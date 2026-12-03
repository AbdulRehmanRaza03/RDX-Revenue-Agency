"use client";

/**
 * Shared lead submission utility.
 *
 * The browser submits to OUR server endpoint (/api/leads), which adds the
 * shared secret token and forwards to Google Apps Script. This keeps the token
 * out of the browser. Includes timeout, localStorage retry, and a mailto
 * fallback so a lead is never lost.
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
  website?: string; // honeypot — must be empty
}

export interface LeadSubmitResult {
  ok: boolean;
  status: "ok" | "error" | "timeout" | "partial_error";
  message?: string;
}

const SUBMIT_TIMEOUT_MS = 15000;
const RETRY_KEY = "rdx_failed_lead";

export async function submitLead(
  payload: LeadSubmitPayload
): Promise<LeadSubmitResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);

  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timer);

    if (!res.ok) {
      const body = await res.json().catch(() => null);
      return {
        ok: false,
        status: "error",
        message: body?.message ?? "Something went wrong. Please try again.",
      };
    }

    await res.json().catch(() => null);
    return { ok: true, status: "ok" };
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
  const recipient = "rdxrevenueagency@gmail.com";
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
