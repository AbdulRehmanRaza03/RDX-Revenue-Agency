"use client";

import * as React from "react";
import {
  Handshake,
  Target,
  Building2,
  Users,
  Database,
  Mail,
  Activity,
  FileBarChart2,
  CheckCircle,
  Zap,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { operationalPipeline } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";

const iconMap: Record<string, LucideIcon> = {
  handshake: Handshake,
  target: Target,
  building: Building2,
  users: Users,
  database: Database,
  mail: Mail,
  activity: Activity,
  report: FileBarChart2,
};

const stageDetails: {
  tool: string;
  deliverable: string;
  qaCheck: string;
}[] = [
  {
    tool: "Zoom Discovery & CRM Audit",
    deliverable: "ICP Specification & Market Niche Brief",
    qaCheck: "Commercial Alignment Check",
  },
  {
    tool: "LinkedIn Sales Nav & Tech Scanners",
    deliverable: "Target Account List (TAM/SAM Mapped)",
    qaCheck: "Intent & Headcount Filter",
  },
  {
    tool: "Firmographic & Revenue Enrichers",
    deliverable: "Account Profile Matrix & Tech Stack Indicators",
    qaCheck: "Funding & Growth Trajectory QA",
  },
  {
    tool: "Org Chart & Buying Committee Scanners",
    deliverable: "Direct Decision-Maker Roster (C-Suite/VPs)",
    qaCheck: "Title & Job Responsibility Verification",
  },
  {
    tool: "Multi-Server SMTP & MX Handshake",
    deliverable: "Scrubbed, 0% Catch-All Prospect Database",
    qaCheck: "Double Bounce & Spam-Trap Removal",
  },
  {
    tool: "Custom Domain Warmup & DNSSEC",
    deliverable: "3-Touch Value Sequences & Sending Cadence",
    qaCheck: "SPF, DKIM, DMARC 100% Health Score",
  },
  {
    tool: "Sentiment Classification & Webhook sync",
    deliverable: "Hot Lead Alerts & Calendar Handoffs",
    qaCheck: "Rapid 15-Minute Response Protocol",
  },
  {
    tool: "Weekly Executive Performance Dossier",
    deliverable: "KPI Dashboard & Next Iteration Roadmap",
    qaCheck: "100% Verified Data Reporting",
  },
];

export function OperationalPipeline() {
  const [activeStage, setActiveStage] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);

  React.useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      setActiveStage((s) => (s + 1) % operationalPipeline.length);
    }, 3200);
    return () => clearInterval(id);
  }, [isPaused]);

  const currentDetail = stageDetails[activeStage] ?? stageDetails[0];
  const currentStage = operationalPipeline[activeStage];

  return (
    <section className="bg-surface-light py-20 dark:bg-surface-dark">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                Standard Operating Procedure (SOP)
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Our 8-stage operational pipeline
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-foreground/75">
                Every outbound campaign moves through a disciplined, 8-layer
                verification chain. Click any stage below to inspect our tools,
                deliverables, and quality-control standards.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                className="rounded-lg border border-border-light bg-background px-3 py-1.5 text-xs font-medium text-foreground/70 transition-colors hover:border-accent hover:text-accent dark:border-border-dark"
              >
                {isPaused ? "▶ Resume Auto-Demo" : "⏸ Pause Simulation"}
              </button>
            </div>
          </div>
        </Reveal>

        {/* Global Pipeline Progress Line */}
        <div className="mt-10">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-border-light dark:bg-border-dark">
            <div
              className="h-full rounded-full bg-accent transition-all duration-700 ease-in-out"
              style={{
                width: `${((activeStage + 1) / operationalPipeline.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* 8 Interactive Stage Cards Grid */}
        <div className="mt-8 grid gap-3.5 sm:grid-cols-2 md:grid-cols-4">
          {operationalPipeline.map((stage, i) => {
            const Icon = iconMap[stage.icon] ?? Target;
            const isActive = i === activeStage;
            const isDone = i < activeStage;
            return (
              <button
                key={stage.title}
                type="button"
                onClick={() => {
                  setActiveStage(i);
                  setIsPaused(true);
                }}
                className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-300 ${
                  isActive
                    ? "border-accent bg-accent/10 shadow-lg ring-2 ring-accent/30 dark:bg-accent/15"
                    : isDone
                      ? "border-border-light bg-background hover:border-accent/40 dark:border-border-dark"
                      : "border-border-light bg-background/60 hover:border-accent/30 dark:border-border-dark"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                        isActive
                          ? "bg-accent text-white"
                          : isDone
                            ? "bg-accent/10 text-accent"
                            : "bg-surface-light text-foreground/50 dark:bg-surface-dark"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-bold text-accent">
                      0{i + 1}
                    </span>
                  </div>

                  <h3
                    className={`mt-3 font-display text-sm font-bold transition-colors ${
                      isActive ? "text-accent" : "text-foreground"
                    }`}
                  >
                    {stage.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-foreground/70">
                    {stage.description}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-border-light/60 pt-2 text-[10px] dark:border-border-dark/60">
                  <span
                    className={`font-semibold ${
                      isActive
                        ? "text-accent"
                        : isDone
                          ? "text-success"
                          : "text-foreground/40"
                    }`}
                  >
                    {isActive ? "Active Stage" : isDone ? "Passed QA" : "Queued"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Live Deep Dive Feature Box */}
        <Reveal delay={0.1}>
          <div className="mt-8 rounded-2xl border border-accent/30 bg-background p-6 shadow-xl dark:border-border-dark">
            <div className="flex flex-col justify-between gap-4 border-b border-border-light pb-4 dark:border-border-dark sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white font-bold">
                  0{activeStage + 1}
                </span>
                <div>
                  <h4 className="font-display text-lg font-bold text-foreground">
                    Stage {activeStage + 1}: {currentStage.title}
                  </h4>
                  <p className="text-xs text-foreground/60">{currentStage.description}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success">
                <ShieldCheck className="h-3.5 w-3.5" />
                {currentDetail.qaCheck}
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border-light bg-surface-light p-4 dark:border-border-dark dark:bg-surface-dark">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Technology &amp; Verification Layer
                </p>
                <p className="mt-1.5 font-display text-sm font-bold text-foreground">
                  {currentDetail.tool}
                </p>
              </div>

              <div className="rounded-xl border border-border-light bg-surface-light p-4 dark:border-border-dark dark:bg-surface-dark">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Verified Stage Deliverable
                </p>
                <p className="mt-1.5 font-display text-sm font-bold text-foreground">
                  {currentDetail.deliverable}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
