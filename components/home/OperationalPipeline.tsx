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
  CheckCircle2,
  ShieldCheck,
  Cpu,
  FileText,
  ChevronDown,
  Layers,
  Sparkles,
  Lock,
  X,
  Play,
  Pause,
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

interface StageDetail {
  timing: string;
  toolsUsed: string[];
  qualityChecks: string[];
  deliverable: string;
  sopSummary: string;
}

const detailedStages: StageDetail[] = [
  {
    timing: "First",
    toolsUsed: ["Discovery call", "Onboarding notes"],
    qualityChecks: [
      "Confirm business goals and target market",
      "Clarify what a qualified prospect looks like",
      "Agree on reporting cadence and scope",
    ],
    deliverable: "Defined goals and campaign scope",
    sopSummary: "We align on objectives, target accounts, and what a successful outcome looks like before any outreach begins.",
  },
  {
    timing: "Second",
    toolsUsed: ["Market research", "Firmographic filtering"],
    qualityChecks: [
      "Define the ideal customer profile",
      "Narrow industry, company size, and geography",
      "Document buying triggers and fit criteria",
    ],
    deliverable: "Ideal customer profile and target market",
    sopSummary: "We research the accounts and buyer criteria that best fit your offer, so outreach is relevant rather than spray-and-pray.",
  },
  {
    timing: "Third",
    toolsUsed: ["Company research", "Account discovery"],
    qualityChecks: [
      "Discover companies matching the profile",
      "Verify the company is active and relevant",
      "Prioritize accounts by fit and intent",
    ],
    deliverable: "Shortlist of relevant target companies",
    sopSummary: "We identify companies that match your profile, so effort is focused on accounts most likely to engage.",
  },
  {
    timing: "Fourth",
    toolsUsed: ["LinkedIn research", "Decision-maker mapping"],
    qualityChecks: [
      "Identify founders, CEOs, directors and decision-makers",
      "Confirm role relevance and authority",
      "Map the buying committee where relevant",
    ],
    deliverable: "Decision-maker list per account",
    sopSummary: "We identify the specific people who can act on your offer, not generic inboxes.",
  },
  {
    timing: "Fifth",
    toolsUsed: ["Contact discovery", "Email verification"],
    qualityChecks: [
      "Collect relevant business information",
      "Validate contact data before use",
      "Deduplicate and organize records",
    ],
    deliverable: "Verified, organized contact data",
    sopSummary: "We validate and organize contact data so outreach reaches real, relevant people and protects deliverability.",
  },
  {
    timing: "Sixth",
    toolsUsed: ["Copywriting", "Sequencing"],
    qualityChecks: [
      "Write personalized, relevant outreach",
      "Keep messaging truthful and non-deceptive",
      "Include clear opt-out handling",
    ],
    deliverable: "Personalized outreach campaigns",
    sopSummary: "We prepare targeted, personalized cold email campaigns grounded in the research we have already done.",
  },
  {
    timing: "Ongoing",
    toolsUsed: ["Campaign monitoring", "Reply tracking"],
    qualityChecks: [
      "Track delivery, replies, and engagement",
      "Classify responses (interested, not interested, etc.)",
      "Route relevant replies to the right owner",
    ],
    deliverable: "Campaign activity and performance tracking",
    sopSummary: "We monitor campaign activity and report honestly on what is working and what is not.",
  },
  {
    timing: "Recurring",
    toolsUsed: ["Reporting", "Qualification"],
    qualityChecks: [
      "Organize interested prospects",
      "Prepare clear campaign reports",
      "Agree next actions with the client",
    ],
    deliverable: "Qualified leads and campaign reports",
    sopSummary: "We organize interested prospects and provide clear reports so you can act on what the campaign produces.",
  },
];

export function OperationalPipeline() {
  const [activeStage, setActiveStage] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const [isSopOpen, setIsSopOpen] = React.useState(false);

  // Auto-play demo timer (pauses when user interacts or requests pause)
  React.useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      setActiveStage((s) => (s + 1) % operationalPipeline.length);
    }, 3800);
    return () => clearInterval(id);
  }, [isPaused]);

  const currentDetail = detailedStages[activeStage] ?? detailedStages[0];
  const currentStage = operationalPipeline[activeStage];

  // Manual stage selection stops auto-play to give user full reading control
  const handleStageClick = (index: number) => {
    setActiveStage(index);
    setIsPaused(true);
  };

  return (
    <section id="operational-pipeline" className="relative overflow-hidden bg-surface-light py-24 dark:bg-surface-dark">
      {/* Subtle ambient light glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-accent/5 blur-3xl dark:bg-accent/10"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent/5 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent">
                <Sparkles className="h-3.5 w-3.5" />
                Standard Operating Procedure (SOP)
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Our 8-Stage Operational Pipeline
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/75 sm:text-lg">
                Every outbound campaign moves through a disciplined, 8-layer verification chain. Click any stage below to inspect our tools, internal quality gates, and deliverables.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                className="inline-flex items-center gap-2 rounded-xl border border-border-light bg-background px-4 py-2 text-xs font-semibold text-foreground/75 shadow-xs transition-colors hover:border-accent hover:text-accent dark:border-border-dark dark:bg-surface-dark"
              >
                {isPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5 text-accent" />
                    <span>Resume Auto-Demo</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5 text-accent" />
                    <span>Pause Auto-Demo</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </Reveal>

        {/* Animated Connecting Pipeline Flow Line */}
        <div className="relative mt-12 mb-8">
          {/* Base Track */}
          <div className="relative h-2 w-full overflow-hidden rounded-full bg-border-light/80 dark:bg-border-dark">
            {/* Active Stage Filled Progress */}
            <div
              className="h-full rounded-full bg-accent transition-all duration-500 ease-out"
              style={{
                width: `${((activeStage + 1) / operationalPipeline.length) * 100}%`,
              }}
            />
            {/* Animated Pulsing Data Beam Moving from Left to Right */}
            <div className="animate-flow pointer-events-none absolute inset-y-0 w-24 rounded-full bg-gradient-to-r from-transparent via-white/80 to-transparent dark:via-accent/90" />
          </div>

          {/* Step Markers along the pipeline */}
          <div className="mt-3 hidden sm:flex justify-between text-[11px] font-mono font-semibold text-foreground/50">
            {operationalPipeline.map((_, i) => (
              <span
                key={i}
                className={`transition-colors duration-300 ${
                  i === activeStage
                    ? "font-bold text-accent scale-110"
                    : i < activeStage
                      ? "text-success"
                      : "text-foreground/40"
                }`}
              >
                Stage 0{i + 1}
              </span>
            ))}
          </div>
        </div>

        {/* 8 Interactive Stage Cards Grid */}
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {operationalPipeline.map((stage, i) => {
            const Icon = iconMap[stage.icon] ?? Target;
            const isActive = i === activeStage;
            const isDone = i < activeStage;
            return (
              <button
                key={stage.title}
                type="button"
                onClick={() => handleStageClick(i)}
                className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "border-accent bg-accent/10 shadow-md ring-2 ring-accent/30 dark:bg-accent/15"
                    : isDone
                      ? "border-border-light bg-background hover:border-accent/40 dark:border-border-dark dark:bg-background/80"
                      : "border-border-light bg-background/60 hover:border-accent/30 dark:border-border-dark dark:bg-background/40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-xl transition-colors ${
                        isActive
                          ? "bg-accent text-white shadow-xs"
                          : isDone
                            ? "bg-accent/10 text-accent"
                            : "bg-surface-light text-foreground/50 dark:bg-surface-dark"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span
                      className={`font-mono text-xs font-bold ${
                        isActive ? "text-accent" : "text-foreground/50"
                      }`}
                    >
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
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-foreground/70">
                    {stage.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border-light/60 pt-2 text-[10px] dark:border-border-dark/60">
                  <span
                    className={`font-semibold ${
                      isActive
                        ? "text-accent"
                        : isDone
                          ? "text-success"
                          : "text-foreground/40"
                    }`}
                  >
                    {isActive ? "Active Inspection" : isDone ? "Passed QA ✓" : "Queued"}
                  </span>
                  <span className="text-foreground/45 font-medium">
                    {detailedStages[i].timing}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Live Deep Dive Feature Box (Immediate update with Tools, Quality Checks, and Deliverable) */}
        <div className="mt-8 rounded-3xl border border-accent/40 bg-background p-6 shadow-xl dark:border-border-dark sm:p-8 transition-all duration-300">
          {/* Header of Active Stage */}
          <div className="flex flex-col justify-between gap-4 border-b border-border-light pb-5 dark:border-border-dark sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-white font-display text-base font-bold shadow-md shadow-accent/25">
                0{activeStage + 1}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-xl font-bold text-foreground">
                    Stage {activeStage + 1}: {currentStage.title}
                  </h3>
                  <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">
                    {currentDetail.timing}
                  </span>
                </div>
                <p className="mt-1 text-xs text-foreground/65 sm:text-sm">
                  {currentDetail.sopSummary}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full bg-success/10 px-3.5 py-1 text-xs font-semibold text-success">
              <ShieldCheck className="h-4 w-4" />
              Standard Operating Procedure
            </span>
          </div>

          {/* 3-Column Detailed Breakdown: Tools Used, Internal Quality Checks, Client Deliverable */}
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {/* Column 1: Tools Used */}
            <div className="flex flex-col justify-between rounded-2xl border border-border-light bg-surface-light p-5 dark:border-border-dark dark:bg-surface-dark transition-all duration-300">
              <div>
                <div className="flex items-center gap-2 text-accent">
                  <Cpu className="h-4 w-4" />
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider">
                    Tools &amp; Tech Stack
                  </h4>
                </div>
                <ul className="mt-3.5 space-y-2">
                  {currentDetail.toolsUsed.map((tool, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs font-medium text-foreground/80"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent mt-1.5" />
                      <span>{tool}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-border-light/60 dark:border-border-dark/60 text-[11px] text-foreground/50">
                Workflow Demonstration
              </div>
            </div>

            {/* Column 2: Internal Quality Checks */}
            <div className="flex flex-col justify-between rounded-2xl border border-border-light bg-surface-light p-5 dark:border-border-dark dark:bg-surface-dark transition-all duration-300">
              <div>
                <div className="flex items-center gap-2 text-success">
                  <CheckCircle2 className="h-4 w-4" />
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider">
                    Internal Quality Checks
                  </h4>
                </div>
                <ul className="mt-3.5 space-y-2">
                  {currentDetail.qualityChecks.map((check, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-foreground/80 leading-relaxed"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-success mt-0.5" />
                      <span>{check}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-border-light/60 dark:border-border-dark/60 text-[11px] text-foreground/50">
                Internal Quality Standard
              </div>
            </div>

            {/* Column 3: Client Deliverable */}
            <div className="flex flex-col justify-between rounded-2xl border border-accent/25 bg-accent/5 p-5 dark:bg-accent/10 transition-all duration-300">
              <div>
                <div className="flex items-center gap-2 text-accent">
                  <Layers className="h-4 w-4" />
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider">
                    Client Deliverable
                  </h4>
                </div>
                <p className="mt-3.5 font-display text-sm font-bold text-foreground leading-snug">
                  {currentDetail.deliverable}
                </p>
                <p className="mt-2 text-xs text-foreground/70 leading-relaxed">
                  Clean, structured asset delivered directly into your CRM or secure shared workspace.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-accent/20 text-[11px] font-semibold text-accent flex items-center justify-between">
                <span>Campaign Output</span>
                <span>Delivered to client</span>
              </div>
            </div>
          </div>

          {/* Requirement 3: Prominent "Inspect Full Technical SOP Document" Secondary Button */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-border-light pt-6 dark:border-border-dark">
            <div className="flex items-center gap-2 text-xs text-foreground/70">
              <Lock className="h-4 w-4 text-accent" />
              <span>Compliance-aware outreach practices. See our legal pages for details.</span>
            </div>

            <button
              type="button"
              onClick={() => setIsSopOpen((prev) => !prev)}
              aria-expanded={isSopOpen}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl border-2 border-accent/40 bg-surface-light px-5 py-2.5 text-xs font-bold text-accent transition-all hover:bg-accent hover:text-white hover:border-accent hover:shadow-md cursor-pointer dark:bg-surface-dark"
            >
              <FileText className="h-4 w-4" />
              <span>Inspect Full Technical SOP Document</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  isSopOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          {/* Expandable Technical SOP Specifications Drawer */}
          {isSopOpen && (
            <div className="mt-6 rounded-2xl border border-accent/30 bg-surface-light p-6 shadow-inner dark:border-border-dark dark:bg-surface-dark/95 animate-fadeIn transition-all">
              <div className="flex items-center justify-between border-b border-border-light pb-4 dark:border-border-dark">
                <div className="flex items-center gap-2.5">
                  <FileText className="h-5 w-5 text-accent" />
                  <div>
                    <h4 className="font-display text-base font-bold text-foreground">
                      RDX Outbound Operating Procedure
                    </h4>
                    <p className="text-xs text-foreground/60">
                      Our approach to domain setup, verification, sending volume, and handoff — shown as a workflow illustration
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSopOpen(false)}
                  className="rounded-lg p-1.5 text-foreground/50 hover:bg-background hover:text-foreground transition-colors"
                  aria-label="Close SOP details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-2 text-xs leading-relaxed text-foreground/80">
                {/* Protocol 1: Domain Isolation */}
                <div className="space-y-2 rounded-xl border border-border-light bg-background p-4 dark:border-border-dark">
                  <h5 className="font-display font-bold text-sm text-foreground flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/10 text-accent text-[10px]">1</span>
                    Domain Isolation &amp; DNSSEC Standards
                  </h5>
                  <p className="text-foreground/70">
                    Outbound campaigns are run on dedicated secondary sending domains rather than the client&apos;s primary domain. These domains are authenticated with SPF, DKIM, and DMARC records to help protect the client&apos;s primary sender reputation.
                  </p>
                </div>

                {/* Protocol 2: Email Hygiene */}
                <div className="space-y-2 rounded-xl border border-border-light bg-background p-4 dark:border-border-dark">
                  <h5 className="font-display font-bold text-sm text-foreground flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/10 text-accent text-[10px]">2</span>
                    Triple-Pass SMTP Handshake Hygiene
                  </h5>
                  <p className="text-foreground/70">
                    Contact data is verified and deduplicated before outreach. Invalid, catch-all, or risky addresses are removed so campaigns target real, relevant readers.
                  </p>
                </div>

                {/* Protocol 3: Sending Volumes */}
                <div className="space-y-2 rounded-xl border border-border-light bg-background p-4 dark:border-border-dark">
                  <h5 className="font-display font-bold text-sm text-foreground flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/10 text-accent text-[10px]">3</span>
                    Volume Capping &amp; Warmup Protocols
                  </h5>
                  <p className="text-foreground/70">
                    New sending domains and inboxes are warmed up gradually, and daily sending volume is kept disciplined to protect deliverability and inbox placement.
                  </p>
                </div>

                {/* Protocol 4: CRM SLA */}
                <div className="space-y-2 rounded-xl border border-border-light bg-background p-4 dark:border-border-dark">
                  <h5 className="font-display font-bold text-sm text-foreground flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/10 text-accent text-[10px]">4</span>
                    Handoff Protocols &amp; SLA Commitment
                  </h5>
                  <p className="text-foreground/70">
                    When a prospect responds with interest, the lead is routed to the client promptly, and meetings are coordinated using calendar links or direct email follow-up.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-light pt-4 text-xs dark:border-border-dark">
                <span className="text-foreground/60 italic">
                  * Full architectural documentation is shared during client technical onboarding.
                </span>
                <button
                  type="button"
                  onClick={() => setIsSopOpen(false)}
                  className="font-semibold text-accent hover:underline cursor-pointer"
                >
                  Collapse SOP View ↑
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
