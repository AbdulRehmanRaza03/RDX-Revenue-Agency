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
  Clock,
  Sparkles,
  Lock,
  ArrowRight,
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
    timing: "Day 1–2",
    toolsUsed: ["Zoom Executive Discovery", "Notion ICP Workspace", "HubSpot / Salesforce API Sync", "Calendly Routing"],
    qualityChecks: [
      "Commercial TAM/SAM alignment and ACV economic qualification",
      "Baseline domain reputation audit via Google Postmaster & MXToolbox",
      "Buyer persona definitions cross-checked with historical client closed-won deals",
    ],
    deliverable: "Approved ICP Specification Blueprint & Client Onboarding Matrix",
    sopSummary: "Establishes commercial baseline, target company criteria, value proposition messaging angles, and technical CRM integration endpoints.",
  },
  {
    timing: "Day 3–4",
    toolsUsed: ["LinkedIn Sales Navigator", "Clay.com Waterfall Engine", "BuiltWith Enterprise", "Wappalyzer API", "ZoomInfo Intent"],
    qualityChecks: [
      "Firmographic screening (employee headcount, revenue tier, geography)",
      "Technographic stack verification (confirming active modern CRM & software stack)",
      "Automated cross-referencing against client's existing suppression & customer lists",
    ],
    deliverable: "Prioritized Target Account List (500–5,000 Mapped Corporate Accounts)",
    sopSummary: "Deep market mapping isolates high-intent accounts currently investing in solutions adjacent to client offerings.",
  },
  {
    timing: "Day 5–6",
    toolsUsed: ["Crunchbase Enterprise", "Dealroom Intelligence", "Google Cloud Search", "GitHub / StackShare APIs"],
    qualityChecks: [
      "Real-time funding and corporate expansion trigger verification",
      "Operating status check (active corporate domain, zero liquidation signals)",
      "Leadership changes within the target department within the past 90 days",
    ],
    deliverable: "Enriched Account Intelligence Matrix with Buying Triggers",
    sopSummary: "Uncovers contextual event triggers (funding rounds, key hires, tool migrations) that justify cold outreach outreach timing.",
  },
  {
    timing: "Day 7–8",
    toolsUsed: ["LinkedIn Talent & Sales Insights", "Org Chart Hierarchy Mappers", "Apollo.io Enterprise API", "Prospeo Scanners"],
    qualityChecks: [
      "Job responsibility verification (P&L budget holder vs operational practitioner)",
      "Minimum 90-day role tenure confirmation to ensure decision authority",
      "Multi-threading alignment (Champion, Economic Buyer, Technical Evaluator)",
    ],
    deliverable: "Direct Decision-Maker Roster (C-Suite, VPs, Directors with LinkedIn Profiles)",
    sopSummary: "Maps multiple stakeholders within each target account to enable coordinated, role-tailored multi-threaded outreach.",
  },
  {
    timing: "Day 9–10",
    toolsUsed: ["NeverBounce API", "ZeroBounce Multi-Pass", "MillionVerifier", "Direct SMTP Handshake Ping", "DNS MX Verifier"],
    qualityChecks: [
      "Direct SMTP handshake verification with zero email delivery simulation",
      "Strict 100% removal of Catch-All, risky domains, and spam-trap honeypots",
      "Deduplication across past 12-month internal campaign histories",
    ],
    deliverable: "100% Scrubbed Prospect Database (<2% Hard Bounce Guarantee)",
    sopSummary: "Triple-layer email hygiene protocol guarantees domain sender reputation protection and maximum primary inbox deliverability.",
  },
  {
    timing: "Day 11–13",
    toolsUsed: ["Instantly.ai / Smartlead Sequencer", "Google Workspace & M365 Isolated Tenants", "Custom Spintax Generator"],
    qualityChecks: [
      "100% DNS authentication alignment (SPF, 2048-bit DKIM, DMARC p=quarantine)",
      "Automated 21-day inbox warmup with 75%+ peer engagement score",
      "Copy compliance verification (CAN-SPAM physical address, one-click opt-out)",
    ],
    deliverable: "3-Touch Value Sequence with Spintax Variations & Sending Schedule",
    sopSummary: "Human-crafted, research-grounded email sequences deployed across isolated secondary domains to keep primary corporate domains pristine.",
  },
  {
    timing: "Active Daily",
    toolsUsed: ["Webhook Event Listeners", "Slack Real-Time Notifications", "Zapier / Make Orchestration", "CRM Calendar Handoff"],
    qualityChecks: [
      "Hourly bounce rate and spam complaint telemetry (<0.1% strict threshold)",
      "Automated sentiment parsing (Interested, Information Request, OOO, Not Interested)",
      "Rapid 15-minute response SLA for qualified positive replies",
    ],
    deliverable: "Live Positive Reply Alerts & Direct CRM Discovery Call Bookings",
    sopSummary: "Monitors daily inbox health, sentiment classification, and hot-lead handoffs directly into client account executives' calendars.",
  },
  {
    timing: "Weekly / Monthly",
    toolsUsed: ["Looker Studio KPI Dashboard", "Google Sheets Bidirectional Sync", "Executive Dossier Generator", "Notion Portal"],
    qualityChecks: [
      "Full funnel reconciliation (Sent → Delivered → Positive Replies → Booked Calls)",
      "Disqualification analysis to continuously refine subsequent ICP iterations",
      "Attribution reporting comparing CAC to in-house SDR benchmarks",
    ],
    deliverable: "Weekly Executive Outbound Performance Dossier & Bi-Weekly Strategy Sync",
    sopSummary: "Provides transparent reporting on pipeline generated, positive reply rates, and actionable iteration recommendations.",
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
              SOP Verified Protocol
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
                Enterprise API Integration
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
                Triple-Layer Verification Gate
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
                <span>Production Output</span>
                <span>Verified Standard</span>
              </div>
            </div>
          </div>

          {/* Requirement 3: Prominent "Inspect Full Technical SOP Document" Secondary Button */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-border-light pt-6 dark:border-border-dark">
            <div className="flex items-center gap-2 text-xs text-foreground/70">
              <Lock className="h-4 w-4 text-accent" />
              <span>SOC2, GDPR, &amp; CAN-SPAM compliant engineering architecture.</span>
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
                      RDX Outbound Engineering Standard Operating Procedure (SOP-v4.2)
                    </h4>
                    <p className="text-xs text-foreground/60">
                      Technical specifications, domain authentication, hygiene thresholds, and SLA governance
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
                    Outbound campaigns never route through the client&apos;s primary domain. We provision 2 to 4 secondary redirect domains per 1,000 monthly prospects. Each domain is authenticated with custom 2048-bit DKIM keys, strict SPF records (<code className="text-accent">include:_spf.google.com ~all</code>), and aligned DMARC policies.
                  </p>
                </div>

                {/* Protocol 2: Email Hygiene */}
                <div className="space-y-2 rounded-xl border border-border-light bg-background p-4 dark:border-border-dark">
                  <h5 className="font-display font-bold text-sm text-foreground flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/10 text-accent text-[10px]">2</span>
                    Triple-Pass SMTP Handshake Hygiene
                  </h5>
                  <p className="text-foreground/70">
                    Contact data undergoes multi-server verification. Inboxes that return server timeouts, catch-all ambiguity, or historical spam complaints are quarantined. Any list with projected bounce rates &gt;2% is rejected and re-scrubbed before sending.
                  </p>
                </div>

                {/* Protocol 3: Sending Volumes */}
                <div className="space-y-2 rounded-xl border border-border-light bg-background p-4 dark:border-border-dark">
                  <h5 className="font-display font-bold text-sm text-foreground flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/10 text-accent text-[10px]">3</span>
                    Volume Capping &amp; Warmup Protocols
                  </h5>
                  <p className="text-foreground/70">
                    Each secondary inbox undergoes a mandatory 21-day simulated peer warmup with an algorithmic 75%+ positive reply engagement profile. Cold outbound volume is strictly capped at 30 to 40 emails per inbox per day to maintain 99%+ primary inbox placement.
                  </p>
                </div>

                {/* Protocol 4: CRM SLA */}
                <div className="space-y-2 rounded-xl border border-border-light bg-background p-4 dark:border-border-dark">
                  <h5 className="font-display font-bold text-sm text-foreground flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/10 text-accent text-[10px]">4</span>
                    Handoff Protocols &amp; SLA Commitment
                  </h5>
                  <p className="text-foreground/70">
                    When a decision-maker responds with buying interest, webhooks push the lead directly into HubSpot, Salesforce, or client Slack channels within 15 minutes. Meetings are scheduled using direct calendar links or managed email coordination.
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
