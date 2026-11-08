"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Check, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export function RoiCalculator() {
  const [dealSize, setDealSize] = React.useState<number>(8000);
  const [outreachVolume, setOutreachVolume] = React.useState<number>(1000);
  const [industry, setIndustry] = React.useState<string>("SaaS");

  // Industry multiplier heuristics (conservative, realistic B2B ranges)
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

  return (
    <section className="bg-surface-light py-20 dark:bg-surface-dark">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3.5 py-1 text-xs font-semibold text-accent">
              <Calculator className="h-3.5 w-3.5" />
              Interactive B2B Growth Model
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Estimate your outbound pipeline &amp; ROI
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-foreground/70">
              Calculate projected discovery meetings and potential revenue based
              on verified decision-maker research and disciplined cold outreach.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Controls Column */}
          <div className="rounded-2xl border border-border-light bg-background p-6 shadow-sm dark:border-border-dark lg:col-span-6 lg:p-8">
            <h3 className="font-display text-lg font-bold text-foreground">
              Your Campaign Parameters
            </h3>

            {/* Industry Selector */}
            <div className="mt-6">
              <label className="text-xs font-semibold uppercase tracking-wider text-foreground/60">
                Target Industry / Sector
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {["SaaS", "IT Services", "Software Agency", "Consulting Firm"].map(
                  (ind) => (
                    <button
                      key={ind}
                      type="button"
                      onClick={() => setIndustry(ind)}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-all ${
                        industry === ind
                          ? "border-accent bg-accent text-white shadow-sm"
                          : "border-border-light bg-surface-light text-foreground/75 hover:border-accent/40 dark:border-border-dark dark:bg-surface-dark"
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
                <label
                  htmlFor="deal-size"
                  className="font-medium text-foreground"
                >
                  Average Deal Size (ACV / LTV)
                </label>
                <span className="font-display text-base font-bold text-accent">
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
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-surface-light accent-accent dark:bg-surface-dark"
              />
              <div className="mt-1 flex justify-between text-[11px] text-foreground/50">
                <span>$2,000</span>
                <span>$20,000</span>
                <span>$40,000+</span>
              </div>
            </div>

            {/* Monthly Contact Volume Slider */}
            <div className="mt-8">
              <div className="flex items-center justify-between text-sm">
                <label
                  htmlFor="contact-vol"
                  className="font-medium text-foreground"
                >
                  Verified Contacts Researched / Month
                </label>
                <span className="font-display text-base font-bold text-accent">
                  {outreachVolume.toLocaleString()} Prospects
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
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-surface-light accent-accent dark:bg-surface-dark"
              />
              <div className="mt-1 flex justify-between text-[11px] text-foreground/50">
                <span>500 (Pilot)</span>
                <span>1,500 (Growth)</span>
                <span>2,500 (Scale)</span>
              </div>
            </div>

            {/* In-house vs Agency Comparison Micro-Box */}
            <div className="mt-8 rounded-xl border border-border-light bg-surface-light p-4 dark:border-border-dark dark:bg-surface-dark">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <TrendingUp className="h-4 w-4 text-success" />
                Cost Efficiency vs In-House SDR Team
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-foreground/70">
                Hiring, ramping, and equipping a full-time internal sales rep
                costs roughly $8,000/month. RDX delivers verified data and
                managed deliverability at ~70% lower overhead with zero ramp
                lag.
              </p>
            </div>
          </div>

          {/* Results Display Column */}
          <div className="rounded-2xl border border-accent/20 bg-linear-to-b from-primary-dark via-primary-dark to-surface-dark p-6 text-white shadow-xl lg:col-span-6 lg:p-8">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-accent">
                ESTIMATED MONTHLY OUTCOMES
              </span>
              <span className="text-[11px] text-zinc-400">Conservative Model</span>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
                <p className="text-xs text-zinc-400">Qualified Meetings</p>
                <p className="mt-1 font-display text-3xl font-bold text-white">
                  {estimatedMeetings}
                  <span className="text-sm font-normal text-zinc-400">
                    /mo
                  </span>
                </p>
                <p className="mt-1 text-[11px] text-zinc-400">
                  Target decision-makers
                </p>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
                <p className="text-xs text-zinc-400">Expected Closed Deals</p>
                <p className="mt-1 font-display text-3xl font-bold text-success">
                  {estimatedDeals}
                  <span className="text-sm font-normal text-zinc-400">
                    /mo
                  </span>
                </p>
                <p className="mt-1 text-[11px] text-zinc-400">
                  Based on 20% close rate
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-accent/30 bg-accent/10 p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-accent">
                Projected Monthly Pipeline Added
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-4xl font-extrabold text-white">
                  ${estimatedPipeline.toLocaleString()}
                </span>
                <span className="text-xs text-zinc-300">pipeline value</span>
              </div>
              <p className="mt-2 text-xs text-zinc-300">
                Potential new monthly revenue:{" "}
                <strong className="text-success">
                  ${estimatedRevenue.toLocaleString()}
                </strong>{" "}
                per sales cohort.
              </p>
            </div>

            <ul className="mt-6 flex flex-col gap-2 text-xs text-zinc-300">
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-success" />
                <span>Zero domain risk: Isolated DNS &amp; multi-inbox rotation</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-success" />
                <span>100% Manual &amp; SMTP ping verification before sending</span>
              </li>
            </ul>

            <Link
              href="/contact"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-accent py-3.5 text-center text-sm font-bold text-white shadow-lg transition-colors hover:bg-accent-hover"
            >
              Discuss Your Pipeline Targets
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
