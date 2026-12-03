/**
 * POST /api/leads — lead capture (reliability-first rewrite).
 *
 * PRIMARY channel: forward the submission to the Google Apps Script web app,
 * which sends an email to the official RDX inbox and appends a row to a Google
 * Sheet. The shared secret token is added server-side here so it is NEVER
 * exposed to the browser.
 *
 * SECONDARY channel: Supabase is kept as a non-blocking best-effort store. Its
 * failure must never block or fail the user's submission.
 *
 * Flow:
 *   1. Validate payload shape (light) + reject honeypot.
 *   2. Add token and POST to Apps Script (Content-Type text/plain, JSON body).
 *   3. Attempt Supabase insert as a non-blocking secondary (catch-all).
 *   4. Return honest success/error based on the Apps Script result.
 */
import { NextResponse } from "next/server";
import { getAppsScriptConfig, isAppsScriptConfigured } from "@/lib/apps-script";
import { isSupabaseConfigured, getSupabaseAdmin } from "@/lib/supabase-server";
import { checkRateLimit, hashIp } from "@/lib/rate-limit";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "validation_failed", message: "Invalid JSON body." },
      { status: 400 }
    );
  }

  // Honeypot — silently accept (bots) but do nothing.
  if (body.website && String(body.website).length > 0) {
    return NextResponse.json({ ok: true });
  }

  // Light server-side validation of required fields.
  const fullName = typeof body.full_name === "string" ? body.full_name.trim() : "";
  const workEmail = typeof body.work_email === "string" ? body.work_email.trim() : "";
  if (!fullName || !workEmail) {
    return NextResponse.json(
      { ok: false, error: "validation_failed", message: "Name and email are required." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) {
    return NextResponse.json(
      { ok: false, error: "validation_failed", message: "Enter a valid email." },
      { status: 400 }
    );
  }
  if (body.consent_given !== true) {
    return NextResponse.json(
      { ok: false, error: "validation_failed", message: "Consent is required." },
      { status: 400 }
    );
  }

  // Rate limiting (light in-memory).
  const ip = getClientIp(request);
  const ipHash = await hashIp(ip);
  if (!checkRateLimit(ipHash)) {
    return NextResponse.json(
      { ok: false, error: "rate_limited", message: "Too many submissions. Please try again later." },
      { status: 429 }
    );
  }

  // Build the payload we forward to the script (add source context).
  const userAgent = request.headers.get("user-agent") ?? "";
  const sourcePage = request.headers.get("referer") ?? "";

  const scriptPayload = {
    token: "", // filled below from server config
    full_name: fullName,
    work_email: workEmail,
    company_name: body.company_name ?? "",
    role: body.role ?? "",
    selected_offer: body.selected_offer ?? "",
    message: body.message ?? "",
    consent_given: body.consent_given === true,
    website: body.website ?? "", // honeypot passed through for the script
    source_page: sourcePage,
    user_agent: userAgent,
    ip: ip,
  };

  // PRIMARY: Apps Script.
  let primaryOk = false;
  let primaryMessage = "";
  const primaryConfigured = isAppsScriptConfigured();

  if (primaryConfigured) {
    const { endpoint, token } = getAppsScriptConfig();
    scriptPayload.token = token;

    try {
      // Send as text/plain (JSON string) to avoid a CORS preflight against the
      // Apps Script endpoint.
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(scriptPayload),
      });

      // Apps Script typically answers with a redirect if it did not get
      // text/plain; a 200/JSON body means a real response.
      const text = await res.text();
      let parsed: Record<string, unknown> | null = null;
      try {
        parsed = JSON.parse(text) as Record<string, unknown>;
      } catch {
        parsed = null;
      }

      if (res.ok && parsed && typeof parsed === "object") {
        // Apps Script returns { ok: bool, status, email, sheet, message }.
        if (parsed.ok === true) {
          primaryOk = true;
        } else if (parsed.status === "partial_error") {
          // Email or sheet partially failed; still delivered to at least one.
          primaryOk = true;
        }
        primaryMessage = typeof parsed.message === "string" ? parsed.message : "";
      } else {
        // Opaque/redirect/HTML response — uncertain. Treat as NOT ok and rely
        // on fallback. Do not report a false success.
        primaryOk = false;
        primaryMessage = "Primary endpoint returned an unreadable response.";
      }
    } catch (err) {
      primaryOk = false;
      primaryMessage = "Primary endpoint unreachable.";
    }
  } else {
    primaryMessage = "Primary channel not configured.";
  }

  // SECONDARY (non-blocking): Supabase best-effort store.
  let secondaryOk = false;
  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseAdmin();
      const { error } = await supabase.from("agency_leads").insert({
        full_name: fullName,
        work_email: workEmail,
        company_name: body.company_name || null,
        company_website: null,
        revenue_stage: null,
        industry_sales_motion: null,
        selected_challenges: [],
        recommended_roadmap: [body.selected_offer || "Contact form inquiry"],
        lead_source: "contact_form",
        project_notes: body.message || null,
        consent_given: true,
        consent_timestamp: new Date().toISOString(),
        ip_hash: ipHash,
      });
      secondaryOk = !error;
    } catch {
      secondaryOk = false;
    }
  }

  // Decision: success reflects the PRIMARY channel only. Supabase is secondary.
  if (primaryOk) {
    return NextResponse.json({ ok: true, status: "ok" });
  }

  // Primary failed (or unconfigured). If the secondary store worked, we still
  // captured the lead, but the owner gets no email, so surface as error so the
  // client can show the mailto fallback.
  return NextResponse.json(
    {
      ok: false,
      error: primaryConfigured ? "delivery_failed" : "not_configured",
      message:
        primaryConfigured
          ? primaryMessage || "We could not deliver your message. Please email us directly."
          : "Lead capture is not configured yet. Please email us directly.",
      stored_secondary: secondaryOk,
    },
    { status: primaryConfigured ? 502 : 500 }
  );
}
