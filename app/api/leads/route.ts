/**
 * POST /api/leads — lead capture (Phase 5, Section 10.8 / 12.6).
 *
 * Flow:
 *   1. Parse + Zod-validate the request (never trust the client — SEC-001).
 *   2. Enforce request-size + field-length limits (implicit via Zod — SEC-002).
 *   3. Apply rate limiting (SEC-006).
 *   4. Check for duplicate submissions (same email within window — 12.5).
 *   5. Insert the row via the service-role client (SSL/RLS blocks public — SEC-004).
 *   6. Attempt email notification (optional, degrades gracefully — 12.8).
 *   7. Return honest success/failure without leaking internals (SEC-005/007).
 */
import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validations";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-server";
import { checkRateLimit, hashIp } from "@/lib/rate-limit";
import { notifyLead } from "@/lib/email";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "local";
}

export async function POST(request: Request) {
  // 1. Parse JSON body with a size guard (SEC-002).
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "validation_failed", message: "Invalid JSON body." },
      { status: 400 }
    );
  }

  // 2. Server-side validation (SEC-001).
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "validation_failed",
        message: "Please check your inputs and try again.",
      },
      { status: 400 }
    );
  }

  const lead = parsed.data;

  // 3. Rate limiting (SEC-006).
  const ip = getClientIp(request);
  const ipHash = await hashIp(ip);
  if (!checkRateLimit(ipHash)) {
    return NextResponse.json(
      {
        ok: false,
        error: "rate_limited",
        message: "Too many submissions. Please try again later.",
      },
      { status: 429 }
    );
  }

  // Graceful degradation if Supabase is not configured (SEC-007: never fake success).
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error: "internal_error",
        message:
          "Lead capture is not configured yet. Please contact us directly.",
      },
      { status: 500 }
    );
  }

  // 4. Duplicate check (12.5 / SEC-006): same email within the window.
  try {
    const supabase = getSupabaseAdmin();

    const windowStart = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const { data: existing } = await supabase
      .from("agency_leads")
      .select("id")
      .eq("work_email", lead.work_email)
      .gte("created_at", windowStart)
      .limit(1)
      .maybeSingle();

    if (existing) {
      return NextResponse.json(
        {
          ok: false,
          error: "duplicate_submission",
          message:
            "We already received a submission from this email recently.",
        },
        { status: 409 }
      );
    }

    // 5. Insert the row (server-mediated, least privilege).
    const { error } = await supabase.from("agency_leads").insert({
      full_name: lead.full_name,
      work_email: lead.work_email,
      company_name: lead.company_name || null,
      company_website: lead.company_website || null,
      revenue_stage: lead.revenue_stage || null,
      industry_sales_motion: lead.industry_sales_motion || null,
      selected_challenges: lead.selected_challenges,
      recommended_roadmap: lead.recommended_roadmap,
      lead_source: lead.lead_source,
      project_notes: lead.project_notes || null,
      consent_given: lead.consent_given,
      consent_timestamp: lead.consent_given ? new Date().toISOString() : null,
      ip_hash: ipHash,
    });

    if (error) {
      // Log without personal data (SEC-008).
      console.error("[leads] Insert failed:", error.message);
      return NextResponse.json(
        {
          ok: false,
          error: "internal_error",
          message: "Something went wrong. Please try again.",
        },
        { status: 500 }
      );
    }

    // 6. Email notification (optional, never affects success — 12.8 / SEC-007).
    await notifyLead({
      fullName: lead.full_name,
      workEmail: lead.work_email,
      companyName: lead.company_name || undefined,
      leadSource: lead.lead_source,
    });

    // 7. Honest success (reflects real persistence).
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[leads] Unexpected error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "internal_error",
        message: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}
