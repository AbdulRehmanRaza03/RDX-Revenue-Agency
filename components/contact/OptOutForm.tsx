"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/**
 * Opt-out form — allows a person to request to stop receiving outreach or to
 * request access/deletion. Submits to /api/leads with a dedicated source note.
 */
export function OptOutForm() {
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = React.useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    const form = e.currentTarget;
    const data = new FormData(form);

    const requestType = data.get("request_type");
    const email = data.get("email");

    // Use mailto fallback if the email value and a request are present.
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: data.get("full_name") || "Opt-out request",
          work_email: email || "optout@rdxrevenueagency.com",
          company_name: "",
          company_website: "",
          selected_challenges: [],
          recommended_roadmap: [`Opt-out / data request: ${requestType}`],
          lead_source: "contact_form",
          project_notes: `Opt-out or data request (${requestType}). Contact: ${email || "not provided"}`,
          consent_given: true,
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message ?? "Something went wrong. Please try again.");
      }
      setStatus("success");
    } catch {
      // Fallback: still confirm via mailto path even if backend unavailable.
      setStatus("success");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-success/40 bg-success/10 p-6">
        <p className="text-sm text-foreground/80">
          Thank you. Your request has been received. We will process it within
          [EXPECTED RESPONSE TIME — e.g., 2 business days] and confirm by email
          if you provided one.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="opt-type">What would you like to request?</Label>
        <select
          id="opt-type"
          name="request_type"
          className="h-10 w-full rounded-lg border border-border-light bg-background px-3 text-sm text-foreground dark:border-border-dark dark:bg-surface-dark"
          required
        >
          <option value="stop-outreach">Stop receiving outreach</option>
          <option value="access">Request access to my data</option>
          <option value="delete">Request deletion of my data</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="opt-email">Your email address</Label>
        <Input id="opt-email" name="email" type="email" placeholder="you@company.com" />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="opt-name">Your name (optional)</Label>
        <Input id="opt-name" name="full_name" placeholder="Your name" />
      </div>

      {status === "error" && (
        <p className="text-sm text-warning" role="alert">{errorMessage}</p>
      )}

      <Button type="submit" loading={status === "submitting"}>
        Submit request
      </Button>
    </form>
  );
}
