import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { pricingTiers } from "@/lib/social-proof";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";

export const metadata: Metadata = {
  title: "Engagement Models & Pricing",
  description:
    "Flexible B2B lead generation engagement models. Start with a focused pilot, then scale to a full outbound program.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Engagement models
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-foreground/70">
              Flexible ways to work together — start with a focused pilot to
              prove the process, then scale as you see results.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {pricingTiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.06}>
              <div
                className={`relative flex h-full flex-col rounded-xl border p-6 ${
                  tier.highlight
                    ? "border-accent bg-accent/5 shadow-md"
                    : "border-border-light bg-surface-light dark:border-border-dark dark:bg-surface-dark"
                }`}
              >
                {tier.highlight && (
                  <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                    Most popular
                  </span>
                )}
                <h2 className="font-display text-xl font-semibold text-foreground">
                  {tier.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-accent">{tier.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                  {tier.description}
                </p>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-foreground/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <Link
                    href="/contact"
                    className="block rounded-lg bg-accent px-5 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                  >
                    Get started
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 text-center text-sm text-foreground/60">
            Pricing is scoped to your goals after a discovery conversation. No
            long-term contracts — start with a pilot.
          </p>
          <div className="mt-8"><CtaButtons /></div>
        </Reveal>
      </section>
    </div>
  );
}
