"use client";

/**
 * Shared lead submission utility — submits directly to Web3Forms (free plan,
 * client-side only). Web3Forms access keys are intentionally public; spam
 * protection comes from Web3Forms' honeypot ("botcheck") and its domain
 * allowlist, not key secrecy.
 *
 * Includes a timeout, localStorage retry, and a mailto fallback so a lead is
 * never lost.
 */

export interface LeadSubmitPayload {
  full_name: string;
  work_email: string;
  company_name?: string;
  role?: string;
  selected_offer?: string;
  message?: string;
  consent_given: boolean;
  source_page?: string;
  subject?: string;
  extra_fields?: Record<string, string>;
  website?: string; // honeypot — must be empty
}

export interface LeadSubmitResult {
  ok: boolean;
  status: "ok" | "error" | "timeout" | "partial_error";
  message?: string;
}

const SUBMIT_TIMEOUT_MS = 15000;
const RETRY_KEY = "rdx_failed_lead";

async function deliverLead(
  payload: LeadSubmitPayload
): Promise<LeadSubmitResult> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

  if (!accessKey) {
    return {
      ok: false,
      status: "error",
      message:
        "Lead capture is not configured yet. Please email us directly at info@rdxrevenue.agency.",
    };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject:
          payload.subject ||
          `New Lead: Contact Form — RDX (${payload.full_name})`,
        from_name: "RDX Revenue Agency Website",
        name: payload.full_name,
        email: payload.work_email,
        company: payload.company_name || "Not provided",
        role: payload.role || "Not provided",
        selected_offer: payload.selected_offer || "General Inquiry",
        source_page:
          payload.source_page ||
          (typeof window !== "undefined" ? window.location.href : ""),
        message: payload.message || "No additional message provided.",
        ...(payload.extra_fields ?? {}),
        botcheck: payload.website || "",
      }),
      signal: controller.signal,
    });

    clearTimeout(timer);

    const data = (await res.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (res.ok && data?.success === true) {
      return { ok: true, status: "ok" };
    }

    return {
      ok: false,
      status: "error",
      message:
        data?.message ??
        "We could not deliver your message automatically. Please email us directly.",
    };
  } catch (err) {
    clearTimeout(timer);
    const timedOut = err instanceof DOMException && err.name === "AbortError";
    return {
      ok: false,
      status: timedOut ? "timeout" : "error",
      message: timedOut
        ? "The request timed out. Please try again or email us directly."
        : "Network error. Please try again or email us directly.",
    };
  }
}

/** Persist a failed submission so it can be retried once on the next load. */
export function rememberFailedLead(payload: LeadSubmitPayload) {
  try {
    localStorage.setItem(RETRY_KEY, JSON.stringify(payload));
  } catch {
    // localStorage unavailable — nothing to do.
  }
}

/** Retrieve (and clear) a previously failed submission for one retry. */
export function popFailedLead(): LeadSubmitPayload | null {
  try {
    const raw = localStorage.getItem(RETRY_KEY);
    if (!raw) return null;
    localStorage.removeItem(RETRY_KEY);
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/** Build a mailto: fallback link with the visitor's typed data prefilled. */
export function buildMailtoFallback(payload: LeadSubmitPayload): string {
  const recipient = "info@rdxrevenue.agency";
  const subject = `New inquiry (${payload.selected_offer || "General"}) — ${
    payload.company_name || "No company"
  }`;
  const body = [
    `Name: ${payload.full_name}`,
    `Email: ${payload.work_email}`,
    `Company: ${payload.company_name || "-"}`,
    `Role: ${payload.role || "-"}`,
    `Offer: ${payload.selected_offer || "General Inquiry"}`,
    "",
    `Message:`,
    payload.message || "-",
  ].join("\n");

  return `mailto:${recipient}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}


/** Which website form a payload came from, for the admin dashboard. */
function formName(payload: LeadSubmitPayload): string {
  const offer = payload.selected_offer ?? "";
  if (/opt-?out/i.test(offer)) return "opt-out";
  if (/diagnostic/i.test(offer)) return "diagnostic";
  return "contact";
}

/** Save a private copy of the submission in the site's own database. */
async function storeLead(payload: LeadSubmitPayload, delivered: boolean) {
  try {
    let sid = "";
    try {
      sid = sessionStorage.getItem("rdx_sid") ?? "";
    } catch {
      sid = "";
    }
    await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        form: formName(payload),
        full_name: payload.full_name,
        email: payload.work_email,
        company: payload.company_name,
        role: payload.role,
        offer: payload.selected_offer,
        message: payload.message,
        extra: payload.extra_fields ?? {},
        source_page:
          payload.source_page || (typeof window !== "undefined" ? window.location.href : ""),
        sid,
        delivered,
        website: payload.website,
      }),
    });
  } catch {
    // The email copy is the source of truth; a failed save is not shown to the visitor.
  }
}

/**
 * Submit a lead: email it through Web3Forms and save a copy for the admin
 * dashboard. Both run every time, so a lead is stored even if email fails.
 */
export async function submitLead(payload: LeadSubmitPayload): Promise<LeadSubmitResult> {
  const result = await deliverLead(payload);
  await storeLead(payload, result.ok);
  return result;
}
