import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ShieldCheck, Sparkles, HelpCircle, ArrowRight, X, Clock, Flame } from "lucide-react";
import { images } from "@/lib/images";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";

export const metadata: Metadata = {
  title: "B2B Outbound Pricing & Pilot Packages — Transparent Investment",
  description:
    "Transparent pricing for B2B cold email lead generation and prospect research. Start with a free growth assessment or a 30-day proof-of-concept pilot. No multi-month lock-in.",
  alternates: { canonical: "/pricing" },
};

const detailedTiers = [
  {
    name: "Free Growth Assessment",
    price: "$0",
    period: "14-Day Evaluation",
    tagline: "Evaluate your outbound readiness",
    description: "Ideal for founders and sales leaders wanting to audit their current deliverability and sample our research accuracy before investing.",
    highlight: false,
    badge: "Risk-Free Trial",
    badgeColor: "bg-surface-light text-foreground/80 dark:bg-surface-dark",
    ctaLabel: "Claim Free Assessment",
    ctaHref: "/growth-audit",
    features: [
      "Domain health & DNS deliverability audit",
      "25 Sample verified decision-maker contacts",
      "ICP targeting & competitive angle review",
      "Custom Outbound Roadmap PDF report",
      "20-Min Strategy Consultation with Founder",
    ],
    omitted: [
      "Active cold email campaign sending",
      "Dedicated secondary mailbox setup",
      "Ongoing reply classification",
    ],
  },
  {
    name: "Outbound Pilot",
    price: "$1,450",
    period: "per month / 30-day proof",
    tagline: "Validate targeting & messaging",
    description: "A focused 30-day proof-of-concept sprint designed to test messaging angles, protect domain health, and book your first executive calls.",
    highlight: false,
    badge: "Recommended Starting Point",
    badgeColor: "bg-accent/10 text-accent",
    ctaLabel: "Launch 30-Day Pilot",
    ctaHref: "/contact",
    features: [
      "400+ Verified C-Suite & VP decision-makers",
      "2 Dedicated secondary sending domains configured",
      "SPF, DKIM, DMARC authentication & 14-day warmup",
      "Custom 3-touch personalized email sequences",
      "Weekly transparent executive KPI reporting",
      "100% data verification (zero bounce guarantee)",
    ],
    omitted: [
      "CRM two-way automated data sync",
      "Dedicated Slack bridge channel",
    ],
  },
  {
    name: "Growth Engine",
    price: "$2,850",
    period: "per month / scalable pipeline",
    tagline: "Scale qualified outbound meetings",
    description: "Our core full-funnel management program for B2B companies looking for a consistent, hands-off stream of qualified sales discovery calls.",
    highlight: true,
    badge: "Most Popular For Scaling",
    badgeColor: "bg-accent text-white shadow-md",
    ctaLabel: "Scale Your Pipeline",
    ctaHref: "/contact",
    features: [
      "1,000+ Verified target decision-makers monthly",
      "5 Dedicated secondary mailboxes & rotation",
      "Multi-variant A/B messaging & trigger optimization",
      "Rapid reply classification & live calendar handoffs",
      "Bi-weekly strategic pipeline review calls",
      "Dedicated Slack communication channel",
      "HubSpot / Salesforce / Pipedrive data export",
    ],
    omitted: [],
  },
  {
    name: "Enterprise Custom",
    price: "$4,800+",
    period: "tailored scope",
    tagline: "High-volume multi-team acquisition",
    description: "Designed for mid-market and enterprise technology firms with complex buying committees, multiple buyer personas, and high-volume pipeline targets.",
    highlight: false,
    badge: "Enterprise Bespoke",
    badgeColor: "bg-surface-light text-foreground/80 dark:bg-surface-dark",
    ctaLabel: "Request Custom Scope",
    ctaHref: "/contact",
    features: [
      "2,500+ Verified contacts across complex committees",
      "10+ Dedicated mailbox warm-up clusters",
      "Deep firmographic & technographic enrichment",
      "Dedicated campaign strategist & researcher team",
      "Direct two-way CRM sync & webhook automation",
      "Weekly executive strategy & conversion reviews",
    ],
    omitted: [],
  },
];

export default function PricingPage() {
  return (
    <div className="bg-background">
      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-border-light bg-surface-light py-20 dark:border-border-dark dark:bg-surface-dark/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 text-xs font-bold text-accent">
                  <Sparkles className="h-3.5 w-3.5" />
                  Transparent Investment • Zero Long-Term Lock-in
                </span>
                <h1 className="mt-3 font-display text-4xl font-black tracking-tight text-foreground sm:text-5xl">
                  Simple, predictable pricing for predictable pipeline
                </h1>
                <p className="mt-4 text-lg leading-relaxed text-foreground/75">
                  Start with a free growth assessment or a focused 30-day proof-of-concept pilot. Scale to full outbound capacity only when you see genuine executive meetings in your calendar.
                </p>

                <div className="mt-8 flex flex-wrap gap-4 text-xs font-medium text-foreground/80">
                  <div className="flex items-center gap-1.5 rounded-lg border border-border-light bg-background p-2.5 dark:border-border-dark">
                    <ShieldCheck className="h-4 w-4 text-success" />
                    <span>Cancel anytime after 30 days</span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-lg border border-border-light bg-background p-2.5 dark:border-border-dark">
                    <Check className="h-4 w-4 text-accent" />
                    <span>Zero primary domain risk</span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-lg border border-border-light bg-background p-2.5 dark:border-border-dark">
                    <Clock className="h-4 w-4 text-amber-500" />
                    <span>7-Day Rapid Onboarding</span>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="relative h-64 overflow-hidden rounded-2xl border border-border-light shadow-xl dark:border-border-dark sm:h-80">
                  <Image
                    src={images.handshake}
                    alt="RDX executive client partnership handshake"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-xs font-bold uppercase tracking-wider text-accent">
                      The RDX Promise
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-200">
                      We never lock clients into 6-month retainers before proving targeting accuracy and reply sentiment.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards Grid */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {detailedTiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.05}>
              <div
                className={`relative flex h-full flex-col justify-between rounded-3xl border p-6 transition-all duration-300 ${
                  tier.highlight
                    ? "border-accent bg-accent/5 shadow-2xl ring-2 ring-accent/40 dark:bg-accent/10"
                    : "border-border-light bg-surface-light hover:border-accent/40 hover:shadow-lg dark:border-border-dark dark:bg-surface-dark"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold ${tier.badgeColor}`}
                    >
                      {tier.badge}
                    </span>
                    {tier.highlight && (
                      <Flame className="h-4 w-4 text-amber-500 fill-amber-500 animate-pulse" />
                    )}
                  </div>

                  <h2 className="mt-4 font-display text-xl font-extrabold text-foreground">
                    {tier.name}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-accent">
                    {tier.tagline}
                  </p>

                  {/* Price Block */}
                  <div className="mt-5 border-y border-border-light/80 py-4 dark:border-border-dark/80">
                    <div className="flex items-baseline gap-1">
                      <span className="font-display text-4xl font-black text-foreground">
                        {tier.price}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] font-medium text-foreground/60">
                      {tier.period}
                    </p>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-foreground/75">
                    {tier.description}
                  </p>

                  {/* Feature Inclusions */}
                  <div className="mt-6">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-foreground/60">
                      What&apos;s Included:
                    </p>
                    <ul className="mt-3 flex flex-col gap-2.5">
                      {tier.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs leading-snug text-foreground/85"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent font-bold" />
                          <span>{feature}</span>
                        </li>
                      ))}

                      {tier.omitted.map((omitted) => (
                        <li
                          key={omitted}
                          className="flex items-start gap-2 text-xs leading-snug text-foreground/40 line-through"
                        >
                          <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-foreground/30" />
                          <span>{omitted}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-border-light/60 dark:border-border-dark/60">
                  <Link
                    href={tier.ctaHref}
                    className={`block w-full rounded-xl py-3 text-center text-xs font-bold transition-all ${
                      tier.highlight
                        ? "bg-accent text-white shadow-lg shadow-accent/25 hover:bg-accent-hover hover:scale-101"
                        : "border border-border-light bg-background text-foreground hover:border-accent hover:text-accent dark:border-border-dark dark:bg-background/80"
                    }`}
                  >
                    {tier.ctaLabel}
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Feature Comparison Table */}
        <Reveal delay={0.15}>
          <div className="mt-20 overflow-hidden rounded-3xl border border-border-light bg-surface-light shadow-md dark:border-border-dark dark:bg-surface-dark">
            <div className="border-b border-border-light p-6 dark:border-border-dark sm:p-8">
              <h2 className="font-display text-2xl font-bold text-foreground">
                Detailed Package Comparison
              </h2>
              <p className="mt-2 text-sm text-foreground/70">
                Transparent comparison of deliverables, data volumes, and deliverability infrastructure across all tiers.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border-light bg-background/50 font-bold text-foreground dark:border-border-dark">
                    <th className="p-4">Feature / Capability</th>
                    <th className="p-4">Free Audit</th>
                    <th className="p-4">Outbound Pilot</th>
                    <th className="p-4 text-accent">Growth Engine</th>
                    <th className="p-4">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light dark:divide-border-dark text-foreground/80">
                  <tr>
                    <td className="p-4 font-semibold text-foreground">Monthly Verified Prospects</td>
                    <td className="p-4">25 Samples</td>
                    <td className="p-4 font-bold text-foreground">400+</td>
                    <td className="p-4 font-bold text-accent">1,000+</td>
                    <td className="p-4 font-bold text-foreground">2,500+</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-foreground">Dedicated Secondary Domains</td>
                    <td className="p-4 text-foreground/40">—</td>
                    <td className="p-4">2 Domains</td>
                    <td className="p-4 font-bold text-accent">5 Domains</td>
                    <td className="p-4">10+ Domains</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-foreground">Multi-Step SMTP Verification</td>
                    <td className="p-4 text-success">✓ Included</td>
                    <td className="p-4 text-success">✓ Included</td>
                    <td className="p-4 text-success font-bold">✓ Included</td>
                    <td className="p-4 text-success font-bold">✓ Included</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-foreground">Personalized 3-Touch Sequences</td>
                    <td className="p-4 text-foreground/40">—</td>
                    <td className="p-4 text-success">✓ Included</td>
                    <td className="p-4 text-success font-bold">✓ Included (A/B Tested)</td>
                    <td className="p-4 text-success font-bold">✓ Included (Multi-Persona)</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-foreground">Meeting Scheduling &amp; Coordination</td>
                    <td className="p-4 text-foreground/40">—</td>
                    <td className="p-4 text-success">✓ Included</td>
                    <td className="p-4 text-success font-bold">✓ Included</td>
                    <td className="p-4 text-success font-bold">✓ Included</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-foreground">Dedicated Slack Bridge</td>
                    <td className="p-4 text-foreground/40">—</td>
                    <td className="p-4 text-foreground/40">—</td>
                    <td className="p-4 text-success font-bold">✓ Included</td>
                    <td className="p-4 text-success font-bold">✓ Included</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-foreground">Contract Commitment</td>
                    <td className="p-4 font-semibold text-success">None</td>
                    <td className="p-4 font-semibold text-success">30-Day Pilot</td>
                    <td className="p-4 font-semibold text-success">Month-to-Month</td>
                    <td className="p-4 font-semibold text-success">Month-to-Month</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        {/* Closing Risk-Reversal Callout */}
        <Reveal delay={0.2}>
          <div className="mt-16 rounded-3xl border border-border-light bg-surface-light p-8 text-center dark:border-border-dark dark:bg-surface-dark sm:p-12">
            <h3 className="font-display text-2xl font-bold text-foreground">
              Unsure which tier fits your average deal size?
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-foreground/75">
              Book a brief 20-minute discovery consultation. We will analyze your addressable market size, required reply rate, and recommend the most cost-effective starting point.
            </p>
            <div className="mt-8 flex justify-center">
              <CtaButtons />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
