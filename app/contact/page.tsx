import type { Metadata } from "next";
import * as React from "react";
import { Mail, CheckCircle2, Clock, Sparkles, Lock } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Book a Free B2B Lead Gen Strategy Call | RDX Revenue Agency",
  description:
    "Book a free 30-minute B2B lead generation strategy call. Review your ICP, email deliverability, and outbound roadmap with our team.",
  alternates: { canonical: "/contact" },
};

const benefits = [
  "Free 30-minute strategy call — no pressure, no obligation",
  "A clear read on your ICP and target accounts",
  "Actionable next steps for deliverability and outreach",
  "Honest assessment of whether outbound fits your business",
];

export default function ContactPage() {
  return (
    <div className="bg-background py-14 sm:py-20">
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          {/* ============ LEFT: persuasion & trust ============ */}
          <div className="lg:pt-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-xs font-semibold text-accent">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Free Strategy Session · No Pressure</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Let&apos;s Build Your Predictable Pipeline
            </h1>

            <p className="mt-4 text-base leading-relaxed text-foreground/75 sm:text-lg">
              Free 30-minute strategy call. No pressure. We&apos;ll review your
              ideal customer profile, domain deliverability, and outbound
              approach — and tell you honestly whether it&apos;s the right motion
              for your business.
            </p>

            {/* Benefit bullets */}
            <ul className="mt-6 flex flex-col gap-3">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-foreground/80">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            {/* Response-time + privacy trust row */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
              <div className="flex items-center gap-2 text-sm text-foreground/70">
                <Clock className="h-4 w-4 text-accent" />
                <span>We reply within 24 hours</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground/70">
                <Lock className="h-4 w-4 text-accent" />
                <span>Your info is never shared</span>
              </div>
            </div>

            {/* Direct contact email */}
            <div className="mt-8 rounded-xl border border-border-light bg-surface-light p-4 dark:border-border-dark dark:bg-surface-dark">
              <p className="text-xs text-foreground/60">Prefer email? Reach us directly:</p>
              <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
                <a
                  href={`mailto:${siteConfig.emails.info}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                >
                  <Mail className="h-4 w-4" /> {siteConfig.emails.info}
                </a>
                <a
                  href={`mailto:${siteConfig.emails.contact}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                >
                  <Mail className="h-4 w-4" /> {siteConfig.emails.contact}
                </a>
              </div>
            </div>
          </div>

          {/* ============ RIGHT: form card ============ */}
          <div>
            <React.Suspense
              fallback={
                <div className="rounded-2xl border border-border-light bg-surface-light p-6 text-sm text-foreground/60 dark:border-border-dark dark:bg-surface-dark">
                  Loading contact form...
                </div>
              }
            >
              <ContactForm />
            </React.Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
