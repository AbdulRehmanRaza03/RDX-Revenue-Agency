"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { planContextMap, type PlanId } from "@/lib/pricing";
import {
  submitLead,
  rememberFailedLead,
  popFailedLead,
  buildMailtoFallback,
  type LeadSubmitPayload,
} from "@/lib/lead-submit";

const validPlanIds: PlanId[] = ["pilot", "growth", "scale", "commission", "agency"];

function isPlanId(value: string | null): value is PlanId {
  return value !== null && validPlanIds.includes(value as PlanId);
}

/**
 * Contact form — reliability-first.
 * Posts to /api/leads (which forwards to Google Apps Script), with a timeout,
 * mailto fallback on failure, and localStorage retry on the next load.
 * Includes a hidden honeypot and a minimum time-to-submit check.
 */
export function ContactForm() {
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");
  const initialPlan = isPlanId(planParam) ? planParam : "";

  const [selectedPlan, setSelectedPlan] = React.useState<string>(initialPlan);
  const [message, setMessage] = React.useState<string>(
    initialPlan ? planContextMap[initialPlan].prefillMessage : ""
  );
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = React.useState("");
  const [mailtoHref, setMailtoHref] = React.useState("");
  const statusRef = React.useRef<HTMLDivElement>(null);
  const formRef = React.useRef<HTMLFormElement>(null);
  // Lazy initializer (allowed to run once) for the mount timestamp, used by
  // the minimum time-to-submit guard.
  const [mountedAt] = React.useState<number>(() => Date.now());

  // Retry a previously failed submission once on load.
  React.useEffect(() => {
    const failed = popFailedLead();
    if (failed && formRef.current) {
      // Prefill and attempt one retry.
      submitLead(failed).then((r) => {
        if (r.ok) setStatus("success");
      });
    }
  }, []);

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

  function buildPayload(form: HTMLFormElement): LeadSubmitPayload {
    const data = new FormData(form);
    return {
      full_name: String(data.get("full_name") ?? ""),
      work_email: String(data.get("work_email") ?? ""),
      company_name: String(data.get("company_name") ?? ""),
      role: String(data.get("role") ?? ""),
      selected_offer: selectedPlan || "",
      message,
      consent_given: data.get("consent_given") === "on",
      website: String(data.get("website") ?? ""), // honeypot
      source_page: typeof window !== "undefined" ? window.location.href : "",
    };
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    // Minimum time-to-submit (basic bot guard): 3 seconds.
    if (Date.now() - mountedAt < 3000) {
      setStatus("error");
      setErrorMessage("Please wait a moment before submitting.");
      statusRef.current?.focus();
      return;
    }

    const payload = buildPayload(form);

    setStatus("submitting");
    setErrorMessage("");
    setMailtoHref("");

    const result = await submitLead(payload);

    if (result.ok) {
      setStatus("success");
      statusRef.current?.focus();
      return;
    }

    // Failure: keep entered data, prepare mailto fallback, remember for retry.
    setStatus("error");
    setErrorMessage(
      (result.message ??
        "Something went wrong. Please try again or email us directly.") +
        " Your information is still in the form below."
    );
    setMailtoHref(buildMailtoFallback(payload));
    rememberFailedLead(payload);
  }

  if (status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="rounded-xl border border-success/40 bg-success/10 p-6 outline-none"
      >
        <h2 className="font-display text-lg font-semibold text-foreground">
          Message received
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-foreground/70">
          Thank you for reaching out. Your inquiry has been received
          {isPlanId(selectedPlan)
            ? ` regarding the ${planContextMap[selectedPlan].label}`
            : ""}{" "}
          and we will get back to you by email.
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark"
    >
      <h2 className="font-display text-lg font-semibold text-foreground">
        Send us a message
      </h2>

      {/* Honeypot field — hidden from users; bots may fill it. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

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
            <option value="agency">Agency Partnership / White-Label Partnership</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-name">Full name</Label>
          <Input id="contact-name" name="full_name" placeholder="Your name" required autoComplete="name" />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-email">Work email</Label>
          <Input id="contact-email" name="work_email" type="email" placeholder="you@company.com" required autoComplete="email" />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-company">
            Company <span className="text-foreground/50">(optional)</span>
          </Label>
          <Input id="contact-company" name="company_name" placeholder="Company name" autoComplete="organization" />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-role">
            Role <span className="text-foreground/50">(optional)</span>
          </Label>
          <Input id="contact-role" name="role" placeholder="e.g. Founder, Head of Sales" />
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
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="mt-3 rounded-lg border border-warning/40 bg-warning/10 p-3 text-sm text-warning outline-none"
        >
          <p>{errorMessage}</p>
          {mailtoHref && (
            <a href={mailtoHref} className="mt-1 inline-block font-semibold underline">
              Email us directly instead →
            </a>
          )}
        </div>
      )}

      <Button type="submit" className="mt-4 w-full" loading={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
}
