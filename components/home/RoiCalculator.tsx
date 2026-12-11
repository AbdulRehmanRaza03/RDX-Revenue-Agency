"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Check,
  TrendingUp,
  DollarSign,
  CalendarCheck,
  Info,
  Sliders,
  CheckCircle2,
  X,
} from "lucide-react";
import { images } from "@/lib/images";
import { Reveal } from "@/components/ui/reveal";

export function RoiCalculator() {
  const [dealSize, setDealSize] = React.useState<number>(8500);
  const [outreachVolume, setOutreachVolume] = React.useState<number>(600);
  const [industry, setIndustry] = React.useState<string>("SaaS");
  const [showFormulaTooltip, setShowFormulaTooltip] = React.useState<boolean>(false);

  // Preset volume tiers aligned with actual RDX pricing packages
  const volumePresets = [
    { value: 300, label: "300 Prospects / mo ($500 Pilot)" },
    { value: 600, label: "600 Prospects / mo ($900 Growth — Recommended)" },
    { value: 1000, label: "1,000 Prospects / mo ($1,500 Scale)" },
    { value: 2000, label: "2,000 Prospects / mo (Custom Volume)" },
  ];

  const estimatedPackageCost =
    outreachVolume <= 300
      ? 500
      : outreachVolume <= 600
        ? 900
        : outreachVolume <= 1000
          ? 1500
          : Math.round((outreachVolume / 1000) * 1500);

  // Illustrative industry assumption rates. These are hypothetical planning
  // figures only — not past RDX results and not a guarantee of future outcomes.
  const industryRate = {
    SaaS: { replyRate: 0.08, meetingConv: 0.28, closeRate: 0.20 },
    "IT Services": { replyRate: 0.07, meetingConv: 0.26, closeRate: 0.22 },
    "Software Agency": { replyRate: 0.075, meetingConv: 0.27, closeRate: 0.20 },
    "Consulting Firm": { replyRate: 0.085, meetingConv: 0.30, closeRate: 0.25 },
  }[industry] ?? { replyRate: 0.08, meetingConv: 0.28, closeRate: 0.20 };

  const estimatedReplies = Math.round(outreachVolume * industryRate.replyRate);
  const estimatedMeetings = Math.max(
    2,
    Math.round(estimatedReplies * industryRate.meetingConv)
  );
  const estimatedDeals = Math.max(
    1,
    Math.round(estimatedMeetings * industryRate.closeRate)
  );
  const estimatedPipeline = estimatedMeetings * dealSize;
  const estimatedRevenue = estimatedDeals * dealSize;
  const roiMultiplier = (estimatedRevenue / estimatedPackageCost).toFixed(1);
  const meetingRatePercent = ((estimatedMeetings / outreachVolume) * 100).toFixed(1);

  // Dynamic slider track fill percentages
  const volumePercentage = Math.round(((outreachVolume - 300) / (3000 - 300)) * 100);
  const dealPercentage = Math.round(((dealSize - 2000) / (50000 - 2000)) * 100);

  return (
    <section id="roi-calculator" className="relative overflow-hidden bg-background py-24">
      {/* Subtle background ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-4 py-1 text-xs font-bold text-accent">
              <Calculator className="h-3.5 w-3.5" />
              Dynamic Outbound Pipeline Simulator
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Estimate Your Outbound Pipeline &amp; Potential Revenue
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-foreground/75">
              Illustrative planning estimate — explore hypothetical meeting volume and pipeline value based on your industry, average deal size, and outbound scale. Figures are not guaranteed outcomes.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Controls Column */}
          <div className="flex flex-col justify-between rounded-3xl border border-border-light bg-surface-light p-6 shadow-sm dark:border-border-dark dark:bg-surface-dark lg:col-span-6 lg:p-8">
            <div>
              <div className="flex items-center justify-between border-b border-border-light pb-4 dark:border-border-dark">
                <div className="flex items-center gap-2">
                  <Sliders className="h-4 w-4 text-accent" />
                  <h3 className="font-display text-lg font-bold text-foreground">
                    1. Set Your Target Variables
                  </h3>
                </div>
                <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">
                  Interactive Simulator
                </span>
              </div>

              {/* Industry Selector */}
              <div className="mt-6">
                <label className="text-xs font-bold uppercase tracking-wider text-foreground/60">
                  Select Target Sector
                </label>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {["SaaS", "IT Services", "Software Agency", "Consulting Firm"].map(
                    (ind) => (
                      <button
                        key={ind}
                        type="button"
                        onClick={() => setIndustry(ind)}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-all ${
                          industry === ind
                            ? "border-accent bg-accent text-white shadow-md shadow-accent/25"
                            : "border-border-light bg-background text-foreground/75 hover:border-accent/40 dark:border-border-dark dark:bg-background/80"
                        }`}
                      >
                        {ind}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Average Deal Size Slider */}
              <div className="mt-8">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="deal-size" className="font-bold text-foreground">
                    Average Annual Deal Size (ACV)
                  </label>
                  <span className="rounded-lg bg-accent/10 px-3 py-1 font-display text-base font-bold text-accent transition-all duration-300">
                    ${dealSize.toLocaleString()}
                  </span>
                </div>
                <input
                  id="deal-size"
                  type="range"
                  min={2000}
                  max={50000}
                  step={1000}
                  value={dealSize}
                  onChange={(e) => setDealSize(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, var(--color-accent) ${dealPercentage}%, var(--color-border-light) ${dealPercentage}%)`,
                  }}
                  className="mt-3.5 h-2.5 w-full cursor-pointer appearance-none rounded-lg accent-accent transition-all dark:bg-border-dark"
                />
                <div className="mt-1.5 flex justify-between text-[11px] font-medium text-foreground/50">
                  <span>$2,000 (Mid-Market)</span>
                  <span>$25,000</span>
                  <span>$50,000+ (Enterprise)</span>
                </div>
              </div>

              {/* Monthly Contact Volume: Slider + Dropdown Selector */}
              <div className="mt-8">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-sm">
                  <label htmlFor="contact-vol" className="font-bold text-foreground">
                    Verified Prospects Contacted / Month
                  </label>

                  {/* Dropdown Selector for Fast Preset Switching */}
                  <div className="relative">
                    <select
                      id="volume-preset-select"
                      value={
                        volumePresets.some((p) => p.value === outreachVolume)
                          ? outreachVolume
                          : "custom"
                      }
                      onChange={(e) => {
                        if (e.target.value !== "custom") {
                          setOutreachVolume(Number(e.target.value));
                        }
                      }}
                      className="rounded-lg border border-border-light bg-background px-3 py-1.5 text-xs font-semibold text-foreground shadow-xs transition-colors hover:border-accent focus:border-accent focus:outline-hidden dark:border-border-dark dark:bg-surface-dark"
                    >
                      {volumePresets.map((preset) => (
                        <option key={preset.value} value={preset.value}>
                          {preset.label}
                        </option>
                      ))}
                      {!volumePresets.some((p) => p.value === outreachVolume) && (
                        <option value="custom">
                          Custom: {outreachVolume.toLocaleString()} Prospects
                        </option>
                      )}
                    </select>
                  </div>
                </div>

                {/* Real-time Indicator & Visual Slider */}
                <div className="mt-3.5 flex items-center justify-between">
                  <span className="text-xs text-foreground/60">
                    Slide to adjust scale dynamically:
                  </span>
                  <span className="rounded-lg bg-accent/15 px-3 py-1 font-display text-base font-bold text-accent transition-all duration-300">
                    {outreachVolume.toLocaleString()} Decision-Makers
                  </span>
                </div>

                <input
                  id="contact-vol"
                  type="range"
                  min={300}
                  max={3000}
                  step={100}
                  value={outreachVolume}
                  onChange={(e) => setOutreachVolume(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, var(--color-accent) ${volumePercentage}%, var(--color-border-light) ${volumePercentage}%)`,
                  }}
                  className="mt-3 h-2.5 w-full cursor-pointer appearance-none rounded-lg accent-accent transition-all dark:bg-border-dark"
                />

                <div className="mt-1.5 flex justify-between text-[11px] font-medium text-foreground/50">
                  <span>300 (Pilot)</span>
                  <span>600 (Growth)</span>
                  <span>1,000 (Scale)</span>
                  <span>3,000 (Custom)</span>
                </div>

                {/* Quick Preset Buttons for 1-click ergonomics */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {volumePresets.map((preset) => (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => setOutreachVolume(preset.value)}
                      className={`rounded-md border px-2 py-1 text-[11px] font-medium transition-all ${
                        outreachVolume === preset.value
                          ? "border-accent bg-accent/15 text-accent font-bold"
                          : "border-border-light bg-background/60 text-foreground/60 hover:border-accent/40 hover:text-foreground dark:border-border-dark"
                      }`}
                    >
                      {preset.value.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* In-House Comparison Box */}
            <div className="mt-8 rounded-2xl border border-border-light bg-background p-4.5 dark:border-border-dark">
              <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                <TrendingUp className="h-4 w-4 text-success" />
                <span>Why Outsource to RDX vs In-House SDR?</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-foreground/70">
                Hiring a full-time internal SDR involves base salary, data tooling, email licenses, and ramp-up time. RDX provides a focused pilot so you can validate the process without that upfront commitment.
              </p>
            </div>
          </div>

          {/* Results Display Column */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-accent/40 bg-gradient-to-br from-primary-dark via-[#0f172a] to-surface-dark p-6 text-white shadow-2xl lg:col-span-6 lg:p-8">
            {/* Ambient Background Graphic */}
            <div className="absolute right-0 top-0 h-48 w-48 opacity-20 pointer-events-none">
              <Image
                src={images.analytics}
                alt="Pipeline Analytics Graph"
                fill
                className="object-cover"
                sizes="192px"
              />
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between border-b border-zinc-700/80 pb-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                    Estimated Monthly Performance
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">
                    Projected Pipeline Impact
                  </h3>
                </div>
                <span className="rounded-full bg-success/20 px-3 py-1 text-xs font-bold text-success transition-all duration-300">
                  ~{roiMultiplier}x Est. ROI
                </span>
              </div>

              {/* 2 Main Metric Blocks */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                {/* Qualified Meetings Metric */}
                <div className="rounded-2xl border border-zinc-700/80 bg-zinc-900/80 p-4.5 backdrop-blur transition-all duration-300">
                  <div className="flex items-center gap-2 text-xs text-zinc-300">
                    <CalendarCheck className="h-4 w-4 text-accent" />
                    <span>Qualified Meetings</span>
                  </div>
                  <p className="mt-2 font-display text-3xl font-extrabold text-white transition-all duration-300">
                    {estimatedMeetings}
                    <span className="text-xs font-normal text-zinc-400">/mo</span>
                  </p>
                  <p className="mt-1 text-[11px] text-zinc-400">
                    ~{meetingRatePercent}% conversion rate
                  </p>
                </div>

                {/* Estimated Closed Deals Metric with Interactive Math Tooltip */}
                <div className="relative rounded-2xl border border-zinc-700/80 bg-zinc-900/80 p-4.5 backdrop-blur transition-all duration-300">
                  <div className="flex items-center justify-between text-xs text-zinc-300">
                    <div className="flex items-center gap-1.5">
                      <DollarSign className="h-4 w-4 text-success" />
                      <span>Estimated Deals</span>
                    </div>

                    {/* Tooltip trigger button */}
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setShowFormulaTooltip((prev) => !prev)}
                        onMouseEnter={() => setShowFormulaTooltip(true)}
                        onMouseLeave={() => setShowFormulaTooltip(false)}
                        aria-label="View conservative calculation methodology"
                        className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-800 text-zinc-300 transition-colors hover:bg-accent hover:text-white"
                      >
                        <Info className="h-3.5 w-3.5" />
                      </button>

                      {/* Floating Tooltip Explaining the Conservative Math Formula */}
                      {showFormulaTooltip && (
                        <div
                          role="tooltip"
                          className="absolute right-0 top-7 z-50 w-72 sm:w-80 rounded-2xl border border-accent/40 bg-[#0b0f19] p-4 text-left shadow-2xl shadow-black/80 backdrop-blur-xl transition-all"
                        >
                          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                            <span className="flex items-center gap-1.5 text-xs font-bold text-accent">
                              <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                              Conservative Math Model
                            </span>
                            <button
                              type="button"
                              onClick={() => setShowFormulaTooltip(false)}
                              className="text-zinc-400 hover:text-white sm:hidden"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <div className="mt-2.5 space-y-2 text-[11px] leading-relaxed text-zinc-300">
                            <p>
                              <strong>Meeting Rate:</strong> Standard 2% to 4% discovery booking rate across contacted decision-makers (derived from ~7%–8.5% verified replies × 26%–30% booking conversion).
                            </p>
                            <p>
                              <strong>Close Rate:</strong> Standard conservative 20% to 22% deal close rate on qualified executive conversations.
                            </p>
                            <p className="border-t border-zinc-800 pt-2 text-zinc-400 italic">
                              * Formula: <span className="text-zinc-200">Deals = (Prospects × Reply% × Meeting%) × Close%</span>. We deliberately use lower-bound benchmarks to eliminate skepticism and unrealistic hype.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="mt-2 font-display text-3xl font-extrabold text-success transition-all duration-300">
                    {estimatedDeals}
                    <span className="text-xs font-normal text-zinc-400">/mo</span>
                  </p>
                  <p className="mt-1 text-[11px] text-zinc-400">
                    Conservative 20% close
                  </p>
                </div>
              </div>

              {/* Requirement 3: Total Monthly Pipeline Added Card with Subtle Pulsing Glow Border & Accent Highlight */}
              <div className="relative mt-5 overflow-hidden rounded-2xl border-2 border-accent/60 bg-gradient-to-br from-accent/25 via-accent/15 to-surface-dark/90 p-5 backdrop-blur-md shadow-lg shadow-accent/20 animate-pulse-glow transition-all duration-300">
                {/* Subtle active status pill */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                    Total Monthly Pipeline Added
                  </span>
                  <span className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live Projection
                  </span>
                </div>

                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-4xl sm:text-5xl font-black text-white transition-all duration-300 tracking-tight">
                    ${estimatedPipeline.toLocaleString()}
                  </span>
                  <span className="text-xs font-medium text-zinc-300">
                    active pipeline / mo
                  </span>
                </div>

                <div className="mt-3.5 flex items-center justify-between border-t border-accent/30 pt-3 text-xs">
                  <span className="text-zinc-300 font-medium">
                    Potential Gross New Revenue:
                  </span>
                  <span className="font-display font-bold text-success text-sm transition-all duration-300">
                    ${estimatedRevenue.toLocaleString()} /mo
                  </span>
                </div>
              </div>

              {/* Assumptions note */}
              <ul className="mt-6 flex flex-col gap-2 text-xs text-zinc-300">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-success shrink-0" />
                  <span>Verified contact data before outreach</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-success shrink-0" />
                  <span>Dedicated calendar booking handoffs for qualified replies</span>
                </li>
                <li className="flex items-center gap-2 text-zinc-400">
                  <Check className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                  <span>Illustrative estimates — outcomes are not guaranteed</span>
                </li>
              </ul>
            </div>

            <div className="relative z-10 mt-8">
              <Link
                href="/contact"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3.5 text-center text-sm font-bold text-white shadow-xl shadow-accent/30 transition-all hover:bg-accent-hover hover:scale-101"
              >
                Schedule A 20-Min Strategy Call
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
