"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calculator, Check, Sparkles, TrendingUp, DollarSign, CalendarCheck } from "lucide-react";
import { images } from "@/lib/images";
import { Reveal } from "@/components/ui/reveal";

export function RoiCalculator() {
  const [dealSize, setDealSize] = React.useState<number>(8500);
  const [outreachVolume, setOutreachVolume] = React.useState<number>(1000);
  const [industry, setIndustry] = React.useState<string>("SaaS");

  // Industry multiplier heuristics (realistic B2B ranges)
  const industryRate = {
    SaaS: { replyRate: 0.08, meetingConv: 0.28, closeRate: 0.20 },
    "IT Services": { replyRate: 0.07, meetingConv: 0.26, closeRate: 0.22 },
    "Software Agency": { replyRate: 0.075, meetingConv: 0.27, closeRate: 0.20 },
    "Consulting Firm": { replyRate: 0.085, meetingConv: 0.30, closeRate: 0.25 },
  }[industry] ?? { replyRate: 0.08, meetingConv: 0.28, closeRate: 0.20 };

  const estimatedReplies = Math.round(outreachVolume * industryRate.replyRate);
  const estimatedMeetings = Math.max(
    4,
    Math.round(estimatedReplies * industryRate.meetingConv)
  );
  const estimatedDeals = Math.max(
    1,
    Math.round(estimatedMeetings * industryRate.closeRate)
  );
  const estimatedPipeline = estimatedMeetings * dealSize;
  const estimatedRevenue = estimatedDeals * dealSize;
  const roiMultiplier = (estimatedRevenue / 2500).toFixed(1); // compared to typical pilot cost

  return (
    <section className="relative overflow-hidden bg-background py-24">
      {/* Subtle background glow */}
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
              Estimate your outbound pipeline &amp; potential revenue
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-foreground/75">
              Simulate realistic sales meeting volume and pipeline value tailored to your industry, average deal size, and outbound scale.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Controls Column */}
          <div className="flex flex-col justify-between rounded-3xl border border-border-light bg-surface-light p-6 shadow-sm dark:border-border-dark dark:bg-surface-dark lg:col-span-6 lg:p-8">
            <div>
              <div className="flex items-center justify-between border-b border-border-light pb-4 dark:border-border-dark">
                <h3 className="font-display text-lg font-bold text-foreground">
                  1. Set Your Target Variables
                </h3>
                <span className="text-xs font-semibold text-accent">
                  Interactive Model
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
                  <span className="rounded-lg bg-accent/10 px-3 py-1 font-display text-base font-bold text-accent">
                    ${dealSize.toLocaleString()}
                  </span>
                </div>
                <input
                  id="deal-size"
                  type="range"
                  min={2000}
                  max={40000}
                  step={1000}
                  value={dealSize}
                  onChange={(e) => setDealSize(Number(e.target.value))}
                  className="mt-3.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-border-light accent-accent dark:bg-border-dark"
                />
                <div className="mt-1.5 flex justify-between text-[11px] font-medium text-foreground/50">
                  <span>$2,000 (Mid-Market)</span>
                  <span>$20,000</span>
                  <span>$40,000+ (Enterprise)</span>
                </div>
              </div>

              {/* Monthly Contact Volume Slider */}
              <div className="mt-8">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="contact-vol" className="font-bold text-foreground">
                    Verified Prospects Contacted / Month
                  </label>
                  <span className="rounded-lg bg-accent/10 px-3 py-1 font-display text-base font-bold text-accent">
                    {outreachVolume.toLocaleString()} Decision-Makers
                  </span>
                </div>
                <input
                  id="contact-vol"
                  type="range"
                  min={500}
                  max={2500}
                  step={250}
                  value={outreachVolume}
                  onChange={(e) => setOutreachVolume(Number(e.target.value))}
                  className="mt-3.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-border-light accent-accent dark:bg-border-dark"
                />
                <div className="mt-1.5 flex justify-between text-[11px] font-medium text-foreground/50">
                  <span>500 (Pilot Tier)</span>
                  <span>1,500 (Growth Engine)</span>
                  <span>2,500 (Enterprise)</span>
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
                A full-time in-house SDR averages $85k/year base + $15k in data tooling, email licenses, and 3-month ramp lag. RDX launches your verified infrastructure in 7 business days at a fraction of the cost.
              </p>
            </div>
          </div>

          {/* Results Display Column (Refreshed, Attractive Glassmorphic UI with Analytics Visual) */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-accent/40 bg-gradient-to-br from-primary-dark via-[#0f172a] to-surface-dark p-6 text-white shadow-2xl lg:col-span-6 lg:p-8">
            {/* Ambient Background Graphic */}
            <div className="absolute right-0 top-0 h-48 w-48 opacity-20">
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
                <span className="rounded-full bg-success/20 px-3 py-1 text-xs font-bold text-success">
                  ~{roiMultiplier}x Est. ROI
                </span>
              </div>

              {/* 2 Main Metric Blocks */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-zinc-700/80 bg-zinc-900/80 p-4.5 backdrop-blur">
                  <div className="flex items-center gap-2 text-xs text-zinc-300">
                    <CalendarCheck className="h-4 w-4 text-accent" />
                    <span>Qualified Meetings</span>
                  </div>
                  <p className="mt-2 font-display text-3xl font-extrabold text-white">
                    {estimatedMeetings}
                    <span className="text-xs font-normal text-zinc-400">/mo</span>
                  </p>
                  <p className="mt-1 text-[11px] text-zinc-400">
                    Direct executive calls
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-700/80 bg-zinc-900/80 p-4.5 backdrop-blur">
                  <div className="flex items-center gap-2 text-xs text-zinc-300">
                    <DollarSign className="h-4 w-4 text-success" />
                    <span>Estimated Closed Deals</span>
                  </div>
                  <p className="mt-2 font-display text-3xl font-extrabold text-success">
                    {estimatedDeals}
                    <span className="text-xs font-normal text-zinc-400">/mo</span>
                  </p>
                  <p className="mt-1 text-[11px] text-zinc-400">
                    Conservative 20% close
                  </p>
                </div>
              </div>

              {/* Big Pipeline Card */}
              <div className="mt-5 rounded-2xl border border-accent/40 bg-accent/15 p-5 backdrop-blur">
                <p className="text-xs font-bold uppercase tracking-wider text-accent">
                  Total Monthly Pipeline Added
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-black text-white">
                    ${estimatedPipeline.toLocaleString()}
                  </span>
                  <span className="text-xs text-zinc-300">active pipeline</span>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-accent/20 pt-3 text-xs">
                  <span className="text-zinc-300">Potential Gross New Revenue:</span>
                  <span className="font-bold text-success">
                    ${estimatedRevenue.toLocaleString()} /mo
                  </span>
                </div>
              </div>

              {/* Guarantees */}
              <ul className="mt-6 flex flex-col gap-2 text-xs text-zinc-300">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-success" />
                  <span>100% SMTP verified direct emails (zero primary domain risk)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-success" />
                  <span>Dedicated calendar booking handoffs directly into your CRM</span>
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
