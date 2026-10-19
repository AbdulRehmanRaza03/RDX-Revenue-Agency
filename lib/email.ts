/**
 * Email notification (Section 12.8 / 14.2 / SEC-012).
 *
 * Opt-in, server-only. Uses Resend (or Brevo) when configured; otherwise
 * degrades gracefully to local logging. A lead that persists is ALWAYS
 * reported as success regardless of email notification (SEC-007 — success
 * reflects real DB persistence, not email delivery).
 */

interface LeadEmailData {
  fullName: string;
  workEmail: string;
  companyName?: string;
  leadSource: string;
}

/**
 * Attempt to send a lead notification email via Resend's REST API.
 * Never throws — failures are logged and swallowed so the lead result
 * remains based on actual persistence (SEC-007 / SEC-012).
 */
export async function notifyLead(data: LeadEmailData): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const to = process.env.NOTIFY_TO;

  if (!apiKey || !from || !to) {
    console.log(
      `[leads] Email notification skipped (not configured). Lead from ${data.workEmail} persisted.`
    );
    return;
  }

  const subject = `New ${data.leadSource === "diagnostic_quiz" ? "diagnostic" : "contact"} lead: ${data.fullName}`;
  const html = `
    <p><strong>Name:</strong> ${data.fullName}</p>
    <p><strong>Email:</strong> ${data.workEmail}</p>
    ${data.companyName ? `<p><strong>Company:</strong> ${data.companyName}</p>` : ""}
    <p><strong>Source:</strong> ${data.leadSource}</p>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from,
        to,
        subject,
        html,
      }),
    });

    if (!res.ok) {
      // Log without unnecessary personal data (SEC-008).
      console.error(
        `[leads] Email notification failed with status ${res.status}.`
      );
    }
  } catch (err) {
    console.error("[leads] Email notification error:", err);
  }
}
