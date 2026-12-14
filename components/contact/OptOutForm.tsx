"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { submitLead } from "@/lib/lead-submit";

/**
 * Opt-out form — allows a person to request to stop receiving outreach or to
 * request access/deletion. Submits via shared `submitLead` (Web3Forms).
 */
export function OptOutForm() {
  const [status, setStatus] = React.useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = React.useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const requestType = String(data.get("request_type") ?? "stop-outreach");
    const email = String(data.get("email") ?? "").trim();
    const fullName = String(data.get("full_name") ?? "").trim();
    const website = String(data.get("website") ?? "");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address so we can process your request.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    const result = await submitLead({
      full_name: fullName || "Opt-out request",
      work_email: email,
      selected_offer: `Opt-Out (${requestType})`,
      subject: `Opt-Out Request: Do-Not-Contact — RDX (${email})`,
      source_page: typeof window !== "undefined" ? window.location.href : "",
      message: `Opt-out or data request (${requestType}). Contact email: ${email}`,
      extra_fields: {
        request_type: requestType,
      },
      consent_given: true,
      website,
    });

    if (result.ok) {
      setStatus("success");
    } else {
      setStatus("error");
      setErrorMessage(
        result.message ??
          "We could not process your request automatically. Please email us directly at info@rdxrevenue.agency."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-xl border border-success/40 bg-success/10 p-6"
      >
        <p className="text-base text-foreground/85">
          Thank you. Your request has been received. We will process it and
          confirm by email.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Honeypot field — hidden from users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="opt-website">Website</label>
        <input
          id="opt-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="opt-type">What would you like to request?</Label>
        <select
          id="opt-type"
          name="request_type"
          className="min-h-11 w-full rounded-lg border border-border-light bg-background px-3 text-base text-foreground dark:border-border-dark dark:bg-surface-dark"
          required
        >
          <option value="stop-outreach">Stop receiving outreach</option>
          <option value="access">Request access to my data</option>
          <option value="delete">Request deletion of my data</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="opt-email">Your email address</Label>
        <Input
          id="opt-email"
          name="email"
          type="email"
          required
          placeholder="you@company.com"
          className="text-base"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="opt-name">Your name (optional)</Label>
        <Input
          id="opt-name"
          name="full_name"
          placeholder="Your name"
          className="text-base"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-warning" role="alert">
          {errorMessage}
        </p>
      )}

      <Button
        type="submit"
        className="min-h-11 w-full text-base"
        loading={status === "submitting"}
        disabled={status === "submitting"}
      >
        Submit request
      </Button>
    </form>
  );
}
