import type { Metadata } from "next";
import Link from "next/link";
import {
  Check,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Handshake,
  Building2,
  FileText,
  Lock,
  Info,
} from "lucide-react";
import {
  pricingPackages,
  partnershipModels,
  pricingConditions,
  privacyProtectionPoints,
} from "@/lib/pricing";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Pricing — Transparent B2B Lead Generation & Appointment Setting",
  description:
    "Transparent USD pricing for B2B lead generation and appointment setting: $500 30-Day Pilot (paid engagement), $900/month Growth Package, $1,500/month Scale Package, plus Commission and Agency Partnerships.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <div className="bg-background">
      {/* 1. Heading + Short Subheading */}
      <section className="relative overflow-hidden border-b border-border-light bg-surface-light py-16 sm:py-20 dark:border-border-dark dark:bg-surface-dark/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent">
                <Sparkles className="h-3.5 w-3.5" />
                Transparent USD Pricing
              </span>
              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                Transparent pricing for B2B lead generation &amp; appointment setting
              </h1>
              <p className="mt-4 text-base leading-relaxed text-foreground/75 sm:text-lg">
                Clear scope, researched prospect deliverables, and structured
                outreach across every engagement tier. Please note that the
                30-day pilot is a paid engagement, not a free trial.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Three Pricing Cards (Equal Height, Responsive Grid) */}
      <section
        aria-labelledby="standard-packages-heading"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <h2 id="standard-packages-heading" className="sr-only">
          Standard B2B Lead Generation Packages
        </h2>

        <div className="grid gap-8 lg:grid-cols-3 lg:items-stretch">
          {pricingPackages.map((pkg, i) => (
            <Reveal key={pkg.id} delay={i * 0.05} className="h-full">
              <article
                className={`relative flex h-full flex-col justify-between rounded-3xl border p-7 transition-all duration-300 ${
                  pkg.recommended
                    ? "border-accent bg-accent/5 shadow-2xl ring-2 ring-accent/40 dark:bg-accent/10"
                    : "border-border-light bg-surface-light hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg dark:border-border-dark dark:bg-surface-dark"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                        pkg.recommended
                          ? "bg-accent text-white shadow-sm"
                          : "border border-border-light bg-background text-foreground/75 dark:border-border-dark"
                      }`}
                    >
                      {pkg.badge}
                    </span>
                    <span className="text-[11px] font-semibold text-foreground/50">
                      USD
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-extrabold text-foreground">
                    {pkg.name}
                  </h3>

                  {/* Price */}
                  <div className="mt-4 border-y border-border-light/80 py-4 dark:border-border-dark/80">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-4xl font-black tracking-tight text-foreground">
                        {pkg.price}
                      </span>
                      <span className="text-sm font-semibold text-foreground/65">
                        {pkg.billingCycle}
                      </span>
                    </div>
                  </div>

                  {pkg.shortLine && (
                    <p className="mt-4 text-sm leading-relaxed text-foreground/75">
                      {pkg.shortLine}
                    </p>
                  )}

                  {/* Features */}
                  <div className="mt-6">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-foreground/55">
                      Scope &amp; Deliverables
                    </p>
                    <ul className="mt-3 flex flex-col gap-2.5">
                      {pkg.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm leading-snug text-foreground/85"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-8 border-t border-border-light/60 pt-5 dark:border-border-dark/60">
                  <Link
                    href={pkg.ctaHref}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-center text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      pkg.recommended
                        ? "bg-accent text-white shadow-lg shadow-accent/25 hover:bg-accent-hover"
                        : "border border-border-light bg-background text-foreground hover:border-accent hover:text-accent dark:border-border-dark dark:bg-background/80"
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* 3. Two Wide Partnership Cards Below (2-column desktop, stacked mobile) */}
        <div className="mt-16" aria-labelledby="partnerships-heading">
          <div className="mb-8 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              Collaborative Models
            </span>
            <h2
              id="partnerships-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              Performance &amp; Agency Partnerships
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch">
            {partnershipModels.map((model, i) => {
              const Icon = model.id === "commission" ? Handshake : Building2;
              return (
                <Reveal key={model.id} delay={i * 0.06} className="h-full">
                  <article className="flex h-full flex-col justify-between rounded-3xl border border-accent/25 bg-linear-to-br from-surface-light via-surface-light to-accent/5 p-7 shadow-md transition-all duration-300 hover:border-accent/50 hover:shadow-xl dark:from-surface-dark dark:via-surface-dark dark:to-accent/10 sm:p-8">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                            Partnership Model
                          </span>
                          <h3 className="font-display text-xl font-extrabold text-foreground sm:text-2xl">
                            {model.name}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-foreground/75">
                        {model.intro}
                      </p>

                      {/* Exact Price Display */}
                      <div className="mt-5 rounded-2xl border border-accent/25 bg-background/90 px-4 py-3.5 dark:border-border-dark">
                        <p className="font-display text-base font-bold text-accent sm:text-lg">
                          {model.priceDisplay}
                        </p>
                      </div>

                      {/* Features */}
                      <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                        {model.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-xs leading-snug text-foreground/85 sm:text-sm"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Written Agreement Note */}
                      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-border-light bg-background/70 p-4 text-xs leading-relaxed text-foreground/70 dark:border-border-dark">
                        <Info
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <p>{model.note}</p>
                      </div>
                    </div>

                    <div className="mt-8 border-t border-border-light/60 pt-5 dark:border-border-dark/60">
                      <Link
                        href={model.ctaHref}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-center text-sm font-bold text-white shadow-md shadow-accent/20 transition-all hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <span>{model.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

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
