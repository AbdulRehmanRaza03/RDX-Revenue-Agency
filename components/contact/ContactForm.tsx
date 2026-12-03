"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { planContextMap, type PlanId } from "@/lib/pricing";

const validPlanIds: PlanId[] = ["pilot", "growth", "scale", "commission", "agency"];

function isPlanId(value: string | null): value is PlanId {
  return value !== null && validPlanIds.includes(value as PlanId);
}

/**
 * Contact form (Section 8.4).
 * Fields: name, work email, company (optional), selected plan/partnership, message (optional).
 * Reads `?plan=pilot|growth|scale|commission|agency` from URL to preselect context.
 */
export function ContactForm() {
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");
  const initialPlan = isPlanId(planParam) ? planParam : "";

  const [selectedPlan, setSelectedPlan] = React.useState<string>(initialPlan);
  const [message, setMessage] = React.useState<string>(
    initialPlan ? planContextMap[initialPlan].prefillMessage : ""
  );
  const [status, setStatus] = React.useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = React.useState("");

  function handlePlanChange(value: string) {
    setSelectedPlan(value);
    if (isPlanId(value)) {
      setMessage((prev) => {
        const isExistingPrefill = Object.values(planContextMap).some(
          (item) => item.prefillMessage === prev
        );
        if (prev.trim() === "" || isExistingPrefill) {
          return planContextMap[value].prefillMessage;
        }
        return prev;
      });
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const planLabel = isPlanId(selectedPlan)
      ? planContextMap[selectedPlan].label
      : "General Inquiry";

    const payload = {
      full_name: data.get("full_name"),
      work_email: data.get("work_email"),
      company_name: data.get("company_name") || "",
      company_website: "",
      revenue_stage: undefined,
      industry_sales_motion: undefined,
      selected_challenges: [],
      recommended_roadmap: [
        "Contact form inquiry",
        `Selected Plan: ${planLabel}`,
      ],
      lead_source: "contact_form",
      project_notes: message || data.get("project_notes") || "",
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
        <h2 className="font-display text-lg font-semibold text-foreground">
          Message received
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-foreground/70">
          Thank you for reaching out. We will review your inquiry
          {isPlanId(selectedPlan)
            ? ` regarding the ${planContextMap[selectedPlan].label}`
            : ""}{" "}
          and respond soon.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark"
    >
      <h2 className="font-display text-lg font-semibold text-foreground">
        Send us a message
      </h2>

      <div className="mt-4 flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-plan">
            Package or Partnership Interest{" "}
            <span className="text-foreground/50">(optional)</span>
          </Label>
          <select
            id="contact-plan"
            name="selected_plan"
            value={selectedPlan}
            onChange={(e) => handlePlanChange(e.target.value)}
            className="h-10 w-full rounded-lg border border-border-light bg-background px-3 text-sm text-foreground transition-colors focus:border-accent focus:outline-hidden dark:border-border-dark dark:bg-surface-dark"
          >
            <option value="">General Inquiry / Not sure yet</option>
            <option value="pilot">30-Day Pilot — $500 (one-time)</option>
            <option value="growth">Growth Package — $900/month</option>
            <option value="scale">Scale Package — $1,500/month</option>
            <option value="commission">Commission-Based Partnership</option>
            <option value="agency">
              Agency Partnership / White-Label Partnership
            </option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-name">Full name</Label>
          <Input
            id="contact-name"
            name="full_name"
            placeholder="Your name"
            required
            autoComplete="name"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-email">Work email</Label>
          <Input
            id="contact-email"
            name="work_email"
            type="email"
            placeholder="you@company.com"
            required
            autoComplete="email"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-company">
            Company <span className="text-foreground/50">(optional)</span>
          </Label>
          <Input
            id="contact-company"
            name="company_name"
            placeholder="Company name"
            autoComplete="organization"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-message">
            Message <span className="text-foreground/50">(optional)</span>
          </Label>
          <Textarea
            id="contact-message"
            name="project_notes"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your outbound goals"
            rows={4}
          />
        </div>
      </div>

      {/* Privacy disclosure + consent (SEC-010 / DIAG-009) */}
      <label className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-foreground/70">
        <input
          type="checkbox"
          name="consent_given"
          required
          className="mt-0.5 h-4 w-4 rounded border-border-light text-accent dark:border-border-dark"
        />
        <span>
          I agree to the{" "}
          <Link href="/terms-and-conditions" className="underline hover:text-foreground">
            Terms &amp; Conditions
          </Link>{" "}
          and have read the{" "}
          <Link href="/privacy-policy" className="underline hover:text-foreground">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {status === "error" && (
        <p className="mt-3 text-sm text-warning" role="alert">
          {errorMessage}
        </p>
      )}

      <Button type="submit" className="mt-4 w-full" loading={status === "submitting"}>
        Send message
      </Button>
    </form>
  );
}
