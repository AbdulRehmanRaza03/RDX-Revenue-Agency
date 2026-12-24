"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const SERVICES = [
  "B2B lead generation",
  "Cold email outreach",
  "Appointment setting",
  "SDR outsourcing",
  "Prospect research",
  "Lead database building",
  "Other",
];

const input =
  "w-full rounded-xl border border-border-light bg-white px-4 py-3 text-[16px] text-foreground placeholder:text-foreground/55 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

/**
 * One form for both places reviews come from:
 * - mode "client": a client writes their own review on /reviews/submit. It is saved as pending.
 * - mode "admin": the owner types in a review a client sent by email or message.
 */
export function ReviewForm({ mode }: { mode: "client" | "admin" }) {
  const router = useRouter();
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);
    const body = {
      full_name: f.get("full_name"),
      role: f.get("role"),
      company: f.get("company"),
      country: f.get("country"),
      email: f.get("email"),
      service: f.get("service"),
      quote: f.get("quote"),
      rating,
      consent: f.get("consent") === "on",
      publish: f.get("publish") === "on",
      website: f.get("website"),
    };
    setBusy(true);
    try {
      const res = await fetch(mode === "admin" ? "/api/admin/reviews" : "/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok === false) {
        setError(data.error || "Could not save the review. Please try again.");
        return;
      }
      if (mode === "admin") {
        (e.target as HTMLFormElement).reset();
        setRating(5);
        router.refresh();
      }
      setDone(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done && mode === "client") {
    return (
      <div role="status" className="rounded-2xl border border-verified/30 bg-verified/5 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-verified" aria-hidden="true" />
        <h2 className="mt-3 text-[22px] font-bold text-foreground">Thank you for your review</h2>
        <p className="mt-2 text-[16px] text-foreground/70">
          We read every review before it goes live. Yours will appear on our website after a quick check.
        </p>
      </div>
    );
  }

  const shown = hover || rating;

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      {/* Honeypot for bots: hidden from people and screen readers */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset>
        <legend className="mb-2 text-[15px] font-semibold text-foreground">Rating</legend>
        <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(n)}
              onMouseEnter={() => setHover(n)}
              aria-label={`${n} star${n > 1 ? "s" : ""}`}
              aria-pressed={rating === n}
              className="rounded-md p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Star className={cn("h-8 w-8", n <= shown ? "fill-amber-400 text-amber-400" : "text-foreground/25")} aria-hidden="true" />
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[15px] font-semibold text-foreground">Full name *</span>
          <input name="full_name" required autoComplete="name" className={input} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[15px] font-semibold text-foreground">
            Work email {mode === "client" ? "*" : "(private)"}
          </span>
          <input name="email" type="email" required={mode === "client"} autoComplete="email" className={input} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[15px] font-semibold text-foreground">Job title</span>
          <input name="role" autoComplete="organization-title" placeholder="Founder, Head of Sales…" className={input} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[15px] font-semibold text-foreground">Company</span>
          <input name="company" autoComplete="organization" className={input} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[15px] font-semibold text-foreground">Country</span>
          <input name="country" autoComplete="country-name" placeholder="USA, UK…" className={input} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[15px] font-semibold text-foreground">Service used</span>
          <select name="service" className={input} defaultValue="">
            <option value="">Choose one</option>
            {SERVICES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-[15px] font-semibold text-foreground">Review *</span>
        <textarea
          name="quote"
          required
          rows={5}
          maxLength={1500}
          placeholder={mode === "client" ? "What was it like working with RDX? What changed for your pipeline?" : "Paste the client's words exactly as they wrote them."}
          className={input}
        />
      </label>

      <label className="flex items-start gap-3 text-[15px] leading-relaxed text-foreground/80">
        <input name="consent" type="checkbox" required className="mt-1 h-5 w-5 shrink-0 accent-accent" />
        <span>
          {mode === "client"
            ? "I agree that RDX Revenue Agency may publish my name, job title, company and this review on its website. My email stays private."
            : "The client gave written permission to publish this review with their name, title and company."}
        </span>
      </label>

      {mode === "admin" && (
        <label className="flex items-start gap-3 text-[15px] text-foreground/80">
          <input name="publish" type="checkbox" defaultChecked className="mt-1 h-5 w-5 shrink-0 accent-accent" />
          <span>Publish on the website now</span>
        </label>
      )}

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[15px] font-medium text-red-700">
          {error}
        </p>
      )}
      {done && mode === "admin" && (
        <p role="status" className="rounded-xl bg-verified/10 px-4 py-3 text-[15px] font-medium text-verified">
          Review saved.
        </p>
      )}

      <button
        type="submit"
        disabled={busy}
        className="inline-flex w-full items-center justify-center rounded-full bg-accent px-6 py-3.5 text-[16px] font-bold text-white transition-colors hover:bg-accent-hover disabled:opacity-60 sm:w-auto"
      >
        {busy ? "Saving…" : mode === "admin" ? "Add review" : "Submit review"}
      </button>
    </form>
  );
}
