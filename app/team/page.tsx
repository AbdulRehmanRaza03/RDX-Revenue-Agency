import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Users,
  Layers,
  Target,
  MailCheck,
  BarChart3,
  ArrowRight,
  Award,
} from "lucide-react";
import { teamMembers } from "@/lib/social-proof";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";

export const metadata: Metadata = {
  title: "Meet Our Team — Dedicated B2B Outbound Specialists",
  description:
    "Meet the dedicated leadership and operations team at RDX Revenue Agency managing ICP research, verified prospect data, deliverability, copywriting, and campaign reporting.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  const founderMember = teamMembers.find((m) => m.isFounder) ?? teamMembers[0];
  const executionTeam = teamMembers.filter((m) => !m.isFounder);

  const workflowPillars = [
    {
      icon: Target,
      title: "1. Strategy & Intelligence",
      owners: "Abdul Rehman Raza & Faizan Ali",
      description:
        "ICP definition, buying-committee mapping, and high-intent account discovery.",
    },
    {
      icon: MailCheck,
      title: "2. Infrastructure & Data QA",
      owners: "Danish Akram",
      description:
        "Isolated domain setup, SPF/DKIM/DMARC alignment, and email verification.",
    },
    {
      icon: Layers,
      title: "3. Copy & Daily Execution",
      owners: "Alia Amir & Ayesha Sikandar",
      description:
        "Research-backed email sequences, controlled sending cadence, and positive-reply routing.",
    },
    {
      icon: BarChart3,
      title: "4. Reporting & Client Growth",
      owners: "Bisma Asif & Leadership",
      description:
        "Transparent weekly KPI dossiers, pipeline tracking, and bi-weekly optimization syncs.",
    },
  ];

  return (
    <div className="bg-background">
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        {/* Header */}
        <Reveal>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent">
              <Users className="h-3.5 w-3.5" />
              Dedicated {teamMembers.length}-Member Execution Team
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Meet Our Team
            </h1>
            <p className="mt-4 text-base leading-relaxed text-foreground/75 sm:text-lg">
              Your outbound pipeline is never handed off to generic freelancers.
              A structured, specialized team of strategists, researchers,
              deliverability engineers, and campaign managers handles every
              stage end-to-end.
            </p>
          </div>
        </Reveal>

        {/* Featured Founder Leadership Card (No Photo — Clean Monogram Badge) */}
        <Reveal delay={0.05}>
          <div className="mt-12 rounded-3xl border border-accent/30 bg-linear-to-br from-accent/10 via-surface-light to-surface-light p-6 shadow-md dark:via-surface-dark dark:bg-surface-dark sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                {/* Founder photograph (circular) */}
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-accent/40 bg-accent/10 shadow-lg shadow-accent/25 ring-2 ring-accent/10">
                  {founderMember.photoUrl ? (
                    <Image
                      src={founderMember.photoUrl}
                      alt={`${founderMember.name}, ${founderMember.role}`}
                      fill
                      className="object-cover object-center"
                      sizes="80px"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-2xl font-display font-bold text-white">
                      {founderMember.initials}
                    </div>
                  )}
                </div>

                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                      <Award className="h-3 w-3" />
                      Founder
                    </span>
                    <span className="rounded-full border border-accent/25 bg-background px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                      {founderMember.department}
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-display text-2xl font-bold text-foreground">
                    {founderMember.name}
                  </h2>
                  <p className="text-sm font-semibold text-accent">
                    {founderMember.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/75">
                    {founderMember.bio}
                  </p>
                </div>
              </div>

              {/* Founder Responsibilities Box */}
              <div className="shrink-0 rounded-2xl border border-border-light bg-background/90 p-5 dark:border-border-dark lg:w-80">
                <p className="text-xs font-bold uppercase tracking-wider text-foreground/60">
                  Leadership Ownership
                </p>
                <ul className="mt-3 space-y-2">
                  {founderMember.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-foreground/80"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/founder"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline"
                >
                  Read Founder Profile &amp; Background
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Core Execution Team Grid (6 Specialists — Monogram Badges, Zero Photos) */}
        <div className="mt-12">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Core Operations &amp; Delivery Specialists
              </h2>
              <p className="mt-1 text-sm text-foreground/65">
                Every specialist owns a dedicated layer of your outbound
                infrastructure and daily pipeline management.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-success">
              <ShieldCheck className="h-4 w-4" />
              In-House Managed Execution
            </span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {executionTeam.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-border-light bg-surface-light p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg dark:border-border-dark dark:bg-surface-dark">
                  <div>
                    {/* Top Row: Initials Badge + Department Pill */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 font-display text-lg font-bold text-accent">
                        {member.initials}
                      </div>
                      <span className="rounded-full border border-border-light bg-background px-3 py-1 text-[11px] font-semibold text-foreground/70 dark:border-border-dark">
                        {member.department}
                      </span>
                    </div>

                    {/* Name & Role */}
                    <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-accent">
                      {member.role}
                    </p>

                    {/* Expertise Tag */}
                    <span className="mt-2.5 inline-block rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent">
                      {member.expertise}
                    </span>

                    {/* Bio */}
                    <p className="mt-3 text-xs leading-relaxed text-foreground/75">
                      {member.bio}
                    </p>
                  </div>

                  {/* Key Responsibilities */}
                  <div className="mt-5 border-t border-border-light pt-4 dark:border-border-dark">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-foreground/55">
                      Key Responsibilities
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {member.responsibilities.map((resp) => (
                        <li
                          key={resp}
                          className="flex items-start gap-2 text-xs text-foreground/75"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* End-to-End Team Ownership Matrix */}
        <Reveal delay={0.1}>
          <div className="mt-16 rounded-3xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark sm:p-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent">
                <Sparkles className="h-3.5 w-3.5" />
                Coordinated Agency Structure
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
                How Our Team Manages Your Pipeline End-to-End
              </h2>
              <p className="mt-2 text-sm text-foreground/70">
                Instead of one overworked rep guessing every step, four
                coordinated pods manage your account with clear accountability.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {workflowPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-border-light bg-background p-5 dark:border-border-dark"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-sm font-bold text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-[11px] font-semibold text-accent">
                      {pillar.owners}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-foreground/70">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Bottom Founder Link + CTA */}
        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-border-light bg-surface-light p-8 dark:border-border-dark dark:bg-surface-dark sm:flex-row">
            <div>
              <h3 className="font-display text-xl font-bold text-foreground">
                Ready to put our outbound team to work?
              </h3>
              <p className="mt-1 text-sm text-foreground/70">
                Book a 20-minute strategy call to review your ICP, target
                accounts, and launch timeline.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover"
            >
              Book a Meeting →
            </Link>
          </div>

          <div className="mt-10">
            <CtaButtons align="left" />
          </div>
        </Reveal>
      </section>
    </div>
  );
}
