import Image from "next/image";
import Link from "next/link";
import { processSteps } from "@/lib/content";
import { images } from "@/lib/images";
import {
  Search,
  ShieldCheck,
  Mail,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  type LucideIcon,
  Sparkles,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const iconMap: Record<string, LucideIcon> = {
  search: Search,
  check: ShieldCheck,
  mail: Mail,
  chart: BarChart3,
};

const stepTimes = ["Days 1–3", "Days 4–6", "Days 7–10", "Ongoing Weekly"];

/**
 * "How We Work" — Expanded, interactive 4-stage outbound pipeline delivery system.
 * Full-width max-w-6xl with visual flow indicators, timeline badges, and workflow architecture visual.
 */
export function Pipeline() {
  return (
    <section className="bg-surface-light py-20 dark:bg-surface-dark">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                How we work
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                How we turn a researched list into booked meetings
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-foreground/75">
                Outbound fails when companies blast email before doing the
                groundwork. We work in four steps — research, verify,
                personalize, and report — so every message reaches the right
                person and every reply gets handled.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              href="/process"
              className="inline-flex items-center gap-2 rounded-lg border border-border-light bg-background px-4 py-2.5 text-xs font-bold text-foreground transition-all hover:border-accent hover:text-accent dark:border-border-dark"
            >
              Inspect full operational protocol
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>

        {/* 4-Stage Horizontal Flow Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => {
            const Icon = iconMap[step.icon] ?? Search;
            return (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-border-light bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-accent hover:shadow-xl dark:border-border-dark dark:bg-surface-dark/90">
                  <div>
                    {/* Header: Step Number & Timeframe Badge */}
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 font-display text-sm font-bold text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                        0{i + 1}
                      </span>
                      <span className="rounded-full bg-surface-light px-2.5 py-1 text-[11px] font-semibold text-foreground/60 dark:bg-surface-dark">
                        {stepTimes[i]}
                      </span>
                    </div>

                    <div className="mt-5 flex items-center gap-2">
                      <Icon className="h-4 w-4 text-accent" />
                      <h3 className="font-display text-base font-bold text-foreground">
                        {step.title}
                      </h3>
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-foreground/70">
                      {step.description}
                    </p>

                    {/* Deliverables Checklist */}
                    <ul className="mt-5 flex flex-col gap-2 border-t border-border-light/80 pt-4 text-xs text-foreground/80 dark:border-border-dark/80">
                      {step.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                          <span className="text-[11px] leading-snug">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-3">
                    <div className="h-1 w-full overflow-hidden rounded-full bg-surface-light dark:bg-surface-dark">
                      <div
                        className="h-full bg-accent transition-all duration-500 group-hover:w-full"
                        style={{ width: `${(i + 1) * 25}%` }}
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Visual Outbound Pipeline Workflow Banner */}
        <Reveal delay={0.2}>
          <div className="mt-14 overflow-hidden rounded-2xl border border-border-light bg-background shadow-md dark:border-border-dark">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="p-8 lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success">
                  <Sparkles className="h-3.5 w-3.5" />
                  Full-Cycle Infrastructure Setup
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-foreground">
                  Isolated domains. Clean mailboxes. Zero primary domain risk.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/75">
                  We purchase secondary mirror domains, configure SPF, DKIM, and
                  DMARC records, run gradual 14-day automated warmup cycles, and
                  cap send volumes at 35 emails/mailbox daily to safeguard brand
                  reputation.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border-light pt-6 dark:border-border-dark">
                  <div>
                    <p className="font-display text-xl font-bold text-accent">14 Days</p>
                    <p className="text-[11px] text-foreground/60">Automated DNS Warmup</p>
                  </div>
                  <div>
                    <p className="font-display text-xl font-bold text-accent">35 / Day</p>
                    <p className="text-[11px] text-foreground/60">Max Sends Per Mailbox</p>
                  </div>
                  <div>
                    <p className="font-display text-xl font-bold text-accent">Dedicated</p>
                    <p className="text-[11px] text-foreground/60">Secondary Sending Domains</p>
                  </div>
                </div>
              </div>

              <div className="relative h-64 lg:col-span-5 lg:h-full">
                <Image
                  src={images.processWorkflow}
                  alt="RDX systematic technical process workflow"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
