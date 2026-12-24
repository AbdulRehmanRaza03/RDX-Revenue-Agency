"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Lock, ArrowRight } from "lucide-react";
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
 * Contact form — reliability-first, conversion-focused.
 * - Two-step feel inside a single card (optional plan select upfront).
 * - Submits directly to Web3Forms (client-side) for email delivery.
 * - Honeypot, minimum time-to-submit, 30s client-side rate limit, mailto fallback,
 *   and localStorage retry so a lead is never lost.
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
  const [mountedAt] = React.useState<number>(() => Date.now());
  const [lastSubmittedAt, setLastSubmittedAt] = React.useState<number>(0);
  const [step, setStep] = React.useState(1);
  const [stepError, setStepError] = React.useState("");

  /** Check the fields of the current step before moving on. */
  function validateStep(n: number): boolean {
    const form = formRef.current;
    if (!form) return true;
    const data = new FormData(form);
    if (n === 2) {
      const name = String(data.get("full_name") ?? "").trim();
      const email = String(data.get("work_email") ?? "").trim();
      if (!name) return fail("Please enter your name.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please enter a valid work email.");
    }
    if (n === 3 && data.get("consent_given") !== "on") return fail("Please accept the Terms and Privacy Policy.");
    setStepError("");
    return true;
  }
  function fail(msg: string) {
    setStepError(msg);
    return false;
  }
  function next() {
    if (validateStep(step)) setStep((s) => Math.min(3, s + 1));
  }

  // Retry a previously failed submission once on load.
  React.useEffect(() => {
    const failed = popFailedLead();
    if (failed && formRef.current) {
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
    const fullName = String(data.get("full_name") ?? "").trim();
    return {
      full_name: fullName,
      work_email: String(data.get("work_email") ?? "").trim(),
      company_name: String(data.get("company_name") ?? "").trim(),
      role: String(data.get("role") ?? "").trim(),
      selected_offer: selectedPlan || "General Inquiry",
      subject: `New Lead: Contact Form — RDX (${fullName})`,
      message,
      consent_given: data.get("consent_given") === "on",
      extra_fields: {
        company_website: String(data.get("company_website") ?? "").trim(),
        target_markets: data.getAll("target_markets").map(String).join(", "),
        team_size: String(data.get("team_size") ?? ""),
      },
      website: String(data.get("website") ?? ""), // honeypot
      source_page: typeof window !== "undefined" ? window.location.href : "",
    };
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const form = e.currentTarget;

    // Minimum time-to-submit (3s) + 30s resubmit guard.
    const now = Date.now();
    if (now - mountedAt < 3000) {
      setStatus("error");
      setErrorMessage("Please wait a moment before submitting.");
      statusRef.current?.focus();
      return;
    }
    if (now - lastSubmittedAt < 30000) {
      setStatus("error");
      setErrorMessage("You just submitted — please wait 30 seconds before trying again.");
      statusRef.current?.focus();
      return;
    }

    if (!validateStep(2)) {
      setStep(2);
      return;
    }
    if (!validateStep(3)) return;

    const payload = buildPayload(form);
    setLastSubmittedAt(now);
    setStatus("submitting");
    setErrorMessage("");
    setMailtoHref("");

    const result = await submitLead(payload);

    if (result.ok) {
      setStatus("success");
      statusRef.current?.focus();
      return;
    }

    setStatus("error");
    setErrorMessage(
      (result.message ?? "Something went wrong. Please try again or email us directly.") +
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
        className="rounded-3xl border border-border-light bg-white p-10 text-center shadow-[0_40px_80px_-40px_rgb(8_11_17/0.35)] outline-none sm:p-14"
      >
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-verified">
          <CheckCircle2 className="h-9 w-9 text-white" aria-hidden="true" />
        </span>
        <h2 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-foreground">
          Thanks — your request is in.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-[17px] leading-relaxed text-foreground/70">
          We received your details
          {isPlanId(selectedPlan) ? ` about the ${planContextMap[selectedPlan].label}` : ""}. We&apos;ll
          research your market and reply by email within 24 hours to set a time.
        </p>
      </div>
    );
  }

  const services: { value: string; title: string; note: string }[] = [
    { value: "", title: "Not sure yet", note: "Help me choose" },
    { value: "pilot", title: "30-day pilot", note: "$500 one time" },
    { value: "growth", title: "Growth", note: "$900 / month" },
    { value: "scale", title: "Scale", note: "$1,500 / month" },
    { value: "agency", title: "White-label", note: "For agencies" },
    { value: "commission", title: "Commission", note: "Partnership" },
  ];
  const markets = ["USA", "UK", "UAE", "Asia", "Europe", "Other"];
  const fieldClass =
    "h-12 w-full rounded-xl border border-border-light bg-white px-4 text-[16px] text-foreground placeholder:text-foreground/40 transition-colors focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15";
  const labelClass = "text-[15px] font-semibold text-foreground";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-border-light bg-white p-6 shadow-[0_40px_80px_-40px_rgb(8_11_17/0.35)] sm:p-10"
    >
      <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
        Book your strategy call
      </h2>
      <p className="mt-2 text-[16px] text-foreground/60">Three quick steps — about a minute.</p>

      <ol className="mt-6 grid grid-cols-3 gap-2" aria-label="Form progress">
        {["Your goal", "Your details", "Final details"].map((t, i) => (
          <li key={t}>
            <button
              type="button"
              onClick={() => (i + 1 < step ? setStep(i + 1) : undefined)}
              className="w-full text-left"
              aria-current={step === i + 1 ? "step" : undefined}
            >
              <span className={`block h-1.5 rounded-full transition-colors ${step > i ? "bg-accent" : "bg-border-light"}`} />
              <span className={`mt-2 block text-[13px] font-semibold ${step === i + 1 ? "text-accent" : "text-foreground/65"}`}>
                {i + 1}. {t}
              </span>
            </button>
          </li>
        ))}
      </ol>

      {/* Honeypot field — hidden from users; bots may fill it. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={step === 1 ? "block" : "hidden"}>
      <fieldset className="mt-8">
        <legend className={labelClass}>What are you interested in?</legend>
        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {services.map((o) => {
            const checked = selectedPlan === o.value;
            return (
              <label
                key={o.value || "unsure"}
                className={`cursor-pointer rounded-xl border px-4 py-3 transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-accent/20 ${
                  checked ? "border-accent bg-blue-tint" : "border-border-light hover:border-foreground/30"
                }`}
              >
                <input
                  type="radio"
                  name="selected_plan"
                  value={o.value}
                  checked={checked}
                  onChange={() => handlePlanChange(o.value)}
                  className="sr-only"
                />
                <span className="block text-[15px] font-semibold text-foreground">{o.title}</span>
                <span className="block text-[13px] text-foreground/65">{o.note}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-7">
        <legend className={labelClass}>Which markets do you sell into?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {markets.map((m) => (
            <label
              key={m}
              className="cursor-pointer rounded-full border border-border-light px-4 py-2 text-[15px] text-foreground/80 transition-colors has-[:checked]:border-accent has-[:checked]:bg-blue-tint has-[:checked]:text-foreground has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-accent/20"
            >
              <input type="checkbox" name="target_markets" value={m} className="sr-only" />
              {m}
            </label>
          ))}
        </div>
      </fieldset>
        <button type="button" onClick={next} className="mt-8 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-ink text-[17px] font-semibold text-white hover:bg-accent">
          Continue <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className={step === 2 ? "block" : "hidden"}>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-name" className={labelClass}>Full name *</label>
          <input id="contact-name" name="full_name" placeholder="Jane Smith" required autoComplete="name" className={fieldClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-email" className={labelClass}>Work email *</label>
          <input id="contact-email" name="work_email" type="email" placeholder="jane@company.com" required autoComplete="email" className={fieldClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-company" className={labelClass}>Company</label>
          <input id="contact-company" name="company_name" placeholder="Company name" autoComplete="organization" className={fieldClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-site" className={labelClass}>Company website</label>
          <input id="contact-site" name="company_website" placeholder="company.com" autoComplete="url" className={fieldClass} />
        </div>
      </div>
        <button type="button" onClick={next} className="mt-8 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-ink text-[17px] font-semibold text-white hover:bg-accent">
          Continue <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className={step === 3 ? "block" : "hidden"}>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-role" className={labelClass}>Your role</label>
          <input id="contact-role" name="role" placeholder="Founder, Head of Sales…" autoComplete="organization-title" className={fieldClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-team" className={labelClass}>Company size</label>
          <select id="contact-team" name="team_size" defaultValue="" className={fieldClass}>
            <option value="">Select</option>
            <option>1–10 employees</option>
            <option>11–50 employees</option>
            <option>51–200 employees</option>
            <option>201–1,000 employees</option>
            <option>1,000+ employees</option>
          </select>
        </div>
      </div>


      <div className="mt-7 flex flex-col gap-2">
        <label htmlFor="contact-message" className={labelClass}>What would you like to achieve?</label>
        <textarea
          id="contact-message"
          name="project_notes"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="For example: 10 qualified meetings a month with IT directors in the UK."
          rows={4}
          className="w-full rounded-xl border border-border-light bg-white px-4 py-3 text-[16px] text-foreground placeholder:text-foreground/40 focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15"
        />
      </div>

      <label className="mt-6 flex items-start gap-3 text-[14px] leading-relaxed text-foreground/70">
        <input
          type="checkbox"
          name="consent_given"
          required
          className="mt-0.5 h-5 w-5 shrink-0 rounded border-border-light accent-[var(--color-blue)]"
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
          . *
        </span>
      </label>

      {status === "error" && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="mt-4 rounded-xl border border-warning/40 bg-warning/10 p-4 text-[15px] text-warning outline-none"
        >
          <p>{errorMessage}</p>
          {mailtoHref && (
            <a href={mailtoHref} className="mt-1 inline-block font-semibold underline">
              Email us directly instead
            </a>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-7 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-accent text-[17px] font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-70"
      >
        {status === "submitting" ? "Sending…" : (
          <>
            Book my strategy call <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </>
        )}
      </button>

      </div>

      {stepError && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-[15px] text-red-700">{stepError}</p>
      )}

      <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[14px] text-foreground/65">
        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
        No spam. We reply within 24 hours.
      </p>
    </form>
  );
}
