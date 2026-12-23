import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, FileText, Lock } from "lucide-react";
import {
  pricingConditions,
  privacyProtectionPoints,
} from "@/lib/pricing";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/ui/page-header";
import { EngagementModel } from "@/components/home/EngagementModel";
import { PricingCompare } from "@/components/sections/PricingCompare";

export const metadata: Metadata = {
  title: "B2B Lead Generation Pricing — 30-Day Pilot from $500",
  description:
    "Transparent B2B lead generation pricing: $500 30-day pilot, $900/month Growth, $1,500/month Scale, plus commission and agency partnerships. No hidden terms.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <div className="bg-background">
      <PageHeader
        crumbs={[{ label: "Pricing" }]}
        title="Published pricing for B2B lead generation and appointment setting."
        lead="Clear scope and researched prospect volumes at every tier, in USD. The 30-day pilot is a paid engagement, not a free trial."
      />

      <EngagementModel />

      <PricingCompare />

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        {/* 4. Important Pricing & Service Conditions */}
        <Reveal delay={0.1}>
          <section
            aria-labelledby="pricing-conditions-heading"
            className="mt-20 rounded-3xl border border-border-light bg-surface-light p-7 dark:border-border-dark dark:bg-surface-dark sm:p-10"
          >
            <div className="flex items-center gap-3 border-b border-border-light pb-5 dark:border-border-dark">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="pricing-conditions-heading"
                  className="font-display text-xl font-bold text-foreground sm:text-2xl"
                >
                  Important Pricing &amp; Service Conditions
                </h2>
                <p className="mt-1 text-xs text-foreground/65 sm:text-sm">
                  Clear terms governing deliverables, infrastructure, billing,
                  and written agreements.
                </p>
              </div>
            </div>

            <ul className="mt-6 grid gap-3.5 md:grid-cols-2">
              {pricingConditions.map((condition) => (
                <li
                  key={condition}
                  className="flex items-start gap-2.5 rounded-xl border border-border-light/70 bg-background/70 p-3.5 text-xs leading-relaxed text-foreground/80 dark:border-border-dark/70 sm:text-sm"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{condition}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* 5. Privacy, Confidentiality & Data Protection */}
        <Reveal delay={0.15}>
          <section
            aria-labelledby="privacy-protection-heading"
            className="mt-10 rounded-3xl border border-accent/25 bg-linear-to-br from-surface-light via-background to-accent/5 p-7 dark:from-surface-dark dark:via-surface-dark dark:to-accent/10 sm:p-10"
          >
            <div className="flex items-center gap-3 border-b border-border-light pb-5 dark:border-border-dark">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="privacy-protection-heading"
                  className="font-display text-xl font-bold text-foreground sm:text-2xl"
                >
                  Privacy, Confidentiality &amp; Data Protection
                </h2>
                <p className="mt-1 text-xs text-foreground/65 sm:text-sm">
                  How client information, prospect records, and outreach
                  authorizations are handled.
                </p>
              </div>
            </div>

            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {privacyProtectionPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground/80 sm:text-sm"
                >
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border-light pt-6 dark:border-border-dark">
              <p className="text-xs text-foreground/65">
                Review our full legal documentation for website use and data
                handling:
              </p>
              <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
                <Link
                  href="/privacy-policy"
                  className="text-accent underline underline-offset-4 hover:text-accent-hover"
                >
                  Privacy Policy →
                </Link>
                <Link
                  href="/terms-and-conditions"
                  className="text-accent underline underline-offset-4 hover:text-accent-hover"
                >
                  Terms &amp; Conditions →
                </Link>
              </div>
            </div>
          </section>
        </Reveal>
      </section>
    </div>
  );
}
