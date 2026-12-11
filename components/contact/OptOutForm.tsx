"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/**
 * Opt-out form — allows a person to request to stop receiving outreach or to
 * request access/deletion. Submits directly to Web3Forms (client-side).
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
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[RDX Opt-Out] ${requestType}`,
          from_name: "RDX Revenue Agency Website",
          name: data.get("full_name") || "Opt-out request",
          email: email || "info@rdxrevenue.agency",
          request_type: requestType,
          message: `Opt-out or data request (${requestType}). Contact: ${email || "not provided"}`,
          botcheck: "",
        }),
      });

      const json = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;

      if (res.ok && json?.success === true) {
        setStatus("success");
      } else {
        throw new Error(json?.message ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "We could not process your request automatically. Please email us directly at info@rdxrevenue.agency."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-success/40 bg-success/10 p-6">
        <p className="text-sm text-foreground/80">
          Thank you. Your request has been received. We will process it and
          confirm by email if you provided one.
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
