"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { ChallengeId } from "@/lib/diagnosticData";

interface LeadCaptureFormProps {
  selectedChallenges: ChallengeId[];
  recommendations: string[];
  revenueStage: string;
  salesMotion: string;
}

type Status = "idle" | "submitting" | "success" | "error";

/**
 * Lead capture form (Section 8.8, DIAG-008/009).
 * Posts to POST /api/leads with loading/error/success states.
 * Privacy disclosure shown at the point of collection.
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
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      full_name: data.get("full_name"),
      work_email: data.get("work_email"),
      company_name: data.get("company_name") || "",
      company_website: "",
      revenue_stage: revenueStage,
      industry_sales_motion: salesMotion,
      selected_challenges: selectedChallenges,
      recommended_roadmap: recommendations,
      lead_source: "diagnostic_quiz",
      project_notes: "",
      consent_given: data.get("consent_given") === "on",
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message ?? "Something went wrong. Please try again.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-success/40 bg-success/10 p-6">
        <h3 className="font-display text-lg font-semibold text-foreground">
          Thank you — your diagnostic is on its way
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/70">
          We have received your details and recommendations. We will review
          them and follow up with a genuine conversation.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="diag-name">Full name</Label>
        <Input
          id="diag-name"
          name="full_name"
          placeholder="Your name"
          required
          autoComplete="name"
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
        />
      </div>

      {/* Privacy disclosure + consent (DIAG-009) */}
      <label className="flex items-start gap-2 text-xs leading-relaxed text-foreground/70">
        <input
          type="checkbox"
          name="consent_given"
          required
          className="mt-0.5 h-4 w-4 rounded border-border-light text-accent dark:border-border-dark"
        />
        <span>
          I agree to be contacted about my inquiry and understand my details
          are handled as described in the{" "}
          <a
            href="/privacy-policy"
            className="underline hover:text-foreground"
          >
            Privacy Policy
          </a>
          .
        </span>
      </label>

      {status === "error" && (
        <p className="text-sm text-warning" role="alert">
          {errorMessage}
        </p>
      )}

      <Button type="submit" loading={status === "submitting"}>
        Get my results
      </Button>
    </form>
  );
}
