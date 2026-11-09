import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  Users,
  Target,
  BarChart3,
  Sparkles,
  ArrowRight,
  FileCheck2,
  Cpu,
  MailCheck,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { images } from "@/lib/images";
import { founder } from "@/lib/founder";

export const metadata: Metadata = {
  title: "About Our Outbound Infrastructure & Team",
  description:
    "An honest look inside RDX Revenue Agency: our disciplined engineering methodology, technical deliverability standards, core leadership, and outbound philosophy.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const pillars = [
    {
      icon: Target,
      title: "Precision ICP Research",
      description:
        "We never scrape or buy bloated mass lists. Every account is evaluated for firmographic fit, technographic readiness, and active buying intent.",
    },
    {
      icon: MailCheck,
      title: "Zero Domain Risk Architecture",
      description:
        "We build isolated secondary sending domains with dedicated SPF, DKIM, and DMARC authentication so your primary corporate domain remains 100% pristine.",
    },
    {
      icon: FileCheck2,
      title: "Triple-Layer Contact Verification",
      description:
        "Every contact undergoes multi-pass SMTP verification, Catch-All analysis, and LinkedIn profile cross-referencing to maintain bounce rates strictly under 2%.",
    },
    {
      icon: BarChart3,
      title: "Radical Reporting Honesty",
      description:
        "Zero inflated vanity numbers. We report positive replies, booked discovery calls, and actual pipeline value with end-to-end transparency.",
    },
  ];

  const milestones = [
    {
      year: "Phase 1: Research & Setup",
      title: "Bespoke ICP Calibration",
      description:
        "We interview your team to uncover core value drivers, map competitor positioning, and isolate your Tier 1 high-intent accounts.",
    },
    {
      year: "Phase 2: Domain Isolation",
      title: "Technical Infrastructure Setup",
      description:
        "Secondary domains are registered, configured with strict DNS authentication (SPF, DKIM, DMARC), and placed into an automated 21-day warmup cycle.",
    },
    {
      year: "Phase 3: Deep Prospecting",
      title: "Verified Decision-Maker Discovery",
      description:
        "We identify champions and economic buyers with budget authority, verifying direct inboxes through multi-stage SMTP handshakes.",
    },
    {
      year: "Phase 4: Launch & Pipeline",
      title: "Sequenced Outreach & Meeting Booking",
      description:
        "Human-crafted, relevant email sequences are executed with real-time deliverability monitoring, routing qualified positive replies directly to your calendar.",
    },
  ];

  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero Section */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-xs font-semibold text-accent">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Outbound Engineering Standard</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            We Replace Outbound Guesswork with Engineered Predictability
          </h1>

          <p className="mt-5 text-base leading-relaxed text-foreground/75 sm:text-lg">
            {siteConfig.brandName} ({siteConfig.brandFullForm}) is a specialized B2B cold email lead generation agency. We help technology firms and high-value service providers generate qualified sales pipeline through disciplined research, verified prospect data, and rigorous deliverability infrastructure.
          </p>
        </div>

        {/* Visual Gallery Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="relative h-64 overflow-hidden rounded-2xl border border-border-light shadow-sm dark:border-border-dark sm:h-72">
            <Image
              src={images.meeting}
              alt="Strategy session and prospect mapping"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-primary-dark/80 via-transparent to-transparent" />
            <p className="absolute bottom-4 left-4 text-xs font-semibold text-white">
              Strategic ICP Mapping
            </p>
          </div>

          <div className="relative h-64 overflow-hidden rounded-2xl border border-border-light shadow-sm dark:border-border-dark sm:h-72">
            <Image
              src={images.analytics}
              alt="Real-time deliverability monitoring"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-primary-dark/80 via-transparent to-transparent" />
            <p className="absolute bottom-4 left-4 text-xs font-semibold text-white">
              Data &amp; Deliverability Telemetry
            </p>
          </div>

          <div className="relative h-64 overflow-hidden rounded-2xl border border-border-light shadow-sm dark:border-border-dark sm:h-72 sm:col-span-2 lg:col-span-1">
            <Image
              src={images.strategy}
              alt="Executive consultative execution"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-primary-dark/80 via-transparent to-transparent" />
            <p className="absolute bottom-4 left-4 text-xs font-semibold text-white">
              Executive-Level Personalization
            </p>
          </div>
        </div>

        {/* Core Methodology Pillars */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              Our Core Operational Pillars
            </h2>
            <p className="mt-2 text-sm text-foreground/65">
              The fundamental engineering principles that separate our outbound systems from generic spam agencies.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-border-light bg-surface-light p-6 transition-all hover:border-accent/40 hover:shadow-md dark:border-border-dark dark:bg-surface-dark"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-foreground/70">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Agency Timeline & Workflow */}
        <div className="mt-20 rounded-3xl border border-border-light bg-surface-light p-8 dark:border-border-dark dark:bg-surface-dark sm:p-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              Execution Architecture
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
              How We Build &amp; Deploy Outbound Engines
            </h2>
            <p className="mt-2 text-sm text-foreground/65">
              A 4-phase systematic rollout engineered for repeatability and longevity.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((milestone, idx) => (
              <div
                key={milestone.year}
                className="relative flex flex-col justify-between rounded-xl border border-border-light bg-background/80 p-5 dark:border-border-dark"
              >
                <div>
                  <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-bold text-accent">
                    {milestone.year}
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold text-foreground">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-foreground/70">
                    {milestone.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-[11px] font-medium text-emerald-500">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Verified Standard</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance, Brand Safety & What We Never Do */}
        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-border-light bg-surface-light p-8 dark:border-border-dark dark:bg-surface-dark">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-6 w-6 text-accent" />
              <h2 className="font-display text-xl font-bold text-foreground">
                Brand Safety &amp; Legal Compliance
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/75">
              We take reputation protection seriously. Every campaign we launch adheres to strict regulatory and technical standards:
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-foreground/75">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>CAN-SPAM &amp; GDPR Adherence:</strong> Explicit business context, verified corporate emails only, physical address, and instant opt-out functionality.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>Secondary Domain Isolation:</strong> Zero outbound emails are ever sent through your primary corporate domain.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>Frequency Capping:</strong> Maximum 30–40 emails per inbox per day to maintain 99%+ primary inbox placement.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-border-light bg-surface-light p-8 dark:border-border-dark dark:bg-surface-dark">
            <div className="flex items-center gap-2.5">
              <Cpu className="h-6 w-6 text-foreground/70" />
              <h2 className="font-display text-xl font-bold text-foreground">
                What We Do Not Do
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/75">
              Trust is built on boundaries. We explicitly do not offer or claim:
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-foreground/75">
              <li className="flex items-start gap-2">
                <span className="font-bold text-red-500 shrink-0">✕</span>
                <span>We do not send spray-and-pray blasts to 50,000 unverified email addresses.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-red-500 shrink-0">✕</span>
                <span>We do not use uncalibrated AI to generate robotic, embarrassing sales pitches.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-red-500 shrink-0">✕</span>
                <span>We do not claim services outside our core focus (e.g., paid Meta ads or SEO link farms).</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-red-500 shrink-0">✕</span>
                <span>We do not lock clients into predatory 12-month retainers without performance validation.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Leadership & Team CTA Banner */}
        <div className="mt-20 rounded-3xl border border-accent/20 bg-linear-to-r from-accent/10 via-surface-light to-surface-light p-8 sm:p-12 dark:via-surface-dark">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-accent">
                Meet the Practitioners
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-foreground sm:text-3xl">
                Led by Founder {founder.name} &amp; Specialist Engineers
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-foreground/75">
                Learn more about our core delivery team, our founder&apos;s background in outbound systems, and why clients choose RDX over generic sales agencies.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/team"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-hover hover:shadow-md"
              >
                <Users className="h-4 w-4" />
                View Team Members
              </Link>
              <Link
                href="/why-rdx"
                className="inline-flex items-center gap-2 rounded-xl border border-border-light bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-all hover:bg-surface-light dark:border-border-dark dark:hover:bg-surface-dark"
              >
                Why Choose RDX →
              </Link>
            </div>
          </div>
        </div>

        {/* Final CTA Buttons */}
        <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-8 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:bg-accent-hover"
          >
            Schedule Strategy Consultation
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/case-studies"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-light bg-surface-light px-8 py-3.5 text-base font-semibold text-foreground transition-all hover:bg-background dark:border-border-dark dark:bg-surface-dark"
          >
            Review Verified Case Studies
          </Link>
        </div>
      </div>
    </div>
  );
}
