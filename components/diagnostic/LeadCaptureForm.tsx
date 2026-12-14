"use client";

import * as React from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { submitLead } from "@/lib/lead-submit";
import type { ChallengeId } from "@/lib/diagnosticData";

interface LeadCaptureFormProps {
  selectedChallenges: ChallengeId[];
  recommendations: string[];
  revenueStage: string;
  salesMotion: string;
}

type Status = "idle" | "submitting" | "success" | "error";

/**
 * Growth Diagnostic lead capture form.
 * Submits via shared `submitLead` (Web3Forms) with honeypot, double-submit lock,
 * source page tracking, and specific subject line.
 */
export function LeadCaptureForm({
  selectedChallenges,
  recommendations,
  revenueStage,
  salesMotion,
}: LeadCaptureFormProps) {
  const [status, setStatus] = React.useState<Status>("idle");
  const [errorMessage, setErrorMessage] = React.useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const fullName = String(data.get("full_name") ?? "").trim();
    const workEmail = String(data.get("work_email") ?? "").trim();
    const companyName = String(data.get("company_name") ?? "").trim();
    const website = String(data.get("website") ?? "");

    if (!fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) {
      setStatus("error");
      setErrorMessage("Please enter your name and a valid work email address.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    const result = await submitLead({
      full_name: fullName,
      work_email: workEmail,
      company_name: companyName,
      selected_offer: "Growth Diagnostic",
      subject: `New Lead: Growth Diagnostic Form — RDX (${fullName})`,
      source_page: typeof window !== "undefined" ? window.location.href : "",
      message: [
        `Revenue Stage: ${revenueStage}`,
        `Sales Motion: ${salesMotion}`,
        `Challenges: ${selectedChallenges.join(", ") || "None"}`,
        `Recommendations:\n${recommendations.join("\n")}`,
      ].join("\n\n"),
      extra_fields: {
        revenue_stage: revenueStage,
        sales_motion: salesMotion,
      },
      consent_given: data.get("consent_given") === "on",
      website,
    });

    if (result.ok) {
      setStatus("success");
    } else {
      setStatus("error");
      setErrorMessage(
        result.message ?? "Something went wrong. Please try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-xl border border-success/40 bg-success/10 p-6"
      >
        <h3 className="font-display text-lg font-semibold text-foreground">
          Thank you — your diagnostic is on its way
        </h3>
        <p className="mt-2 text-base leading-relaxed text-foreground/75">
          We have received your details and recommendations. We will review them
          and follow up with a genuine conversation.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Honeypot field — hidden from users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="diag-website">Website</label>
        <input
          id="diag-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="diag-name">Full name</Label>
        <Input
          id="diag-name"
          name="full_name"
          placeholder="Your name"
          required
          autoComplete="name"
          className="text-base"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="diag-email">Work email</Label>
        <Input
          id="diag-email"
          name="work_email"
          type="email"
          placeholder="you@company.com"
          required
          autoComplete="email"
          className="text-base"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="diag-company">
          Company <span className="text-foreground/50">(optional)</span>
        </Label>
        <Input
          id="diag-company"
          name="company_name"
          placeholder="Company name"
          autoComplete="organization"
          className="text-base"
        />
      </div>

      {/* Privacy disclosure + consent */}
      <label className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/75">
        <input
          type="checkbox"
          name="consent_given"
          required
          className="mt-1 h-4 w-4 shrink-0 rounded border-border-light text-accent dark:border-border-dark"
        />
        <span>
          I agree to be contacted about my inquiry and understand my details are
          handled as described in the{" "}
          <Link
            href="/privacy-policy"
            className="underline hover:text-foreground"
          >
            Privacy Policy
          </Link>
          .
        </span>
      </label>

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
        Send Diagnostic Report
      </Button>
    </form>
  );
}
