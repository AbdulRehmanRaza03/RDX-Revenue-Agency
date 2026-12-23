"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import {
  COMPANY_SIZES,
  INDUSTRIES,
  formatMoneyShort,
  projectRoi,
  type CompanySizeId,
  type IndustryId,
  type MonthlyPlanId,
} from "@/lib/roi-projection";
import { cn } from "@/lib/utils";

type Metric = "meetings" | "costPerMeeting" | "pipeline" | "revenue";

const metrics: { id: Metric; label: string; help: string }[] = [
  { id: "meetings", label: "Meetings booked", help: "Qualified meetings per quarter. Volume grows as targeting and copy improve." },
  { id: "costPerMeeting", label: "Cost per meeting", help: "Each meeting gets cheaper as the campaign matures." },
  { id: "pipeline", label: "Pipeline value", help: "Meetings × your average deal value." },
  { id: "revenue", label: "Revenue", help: "Closed deals land after your sales cycle, at your close rate." },
];

const dealPresets = [5000, 10000, 25000, 50000];

/**
 * Three-year ROI projection. Inputs on the left, live results on the right:
 * yearly investment, quarterly bars for the chosen metric across three years,
 * and ROI per year. Model and assumptions live in lib/roi-projection.ts.
 */
export function RoiProjection() {
  const [industry, setIndustry] = React.useState<IndustryId>("saas");
  const [companySize, setCompanySize] = React.useState<CompanySizeId>("mid");
  const [salesCycle, setSalesCycle] = React.useState(3);
  const [dealValue, setDealValue] = React.useState(10000);
  const [closeRate, setCloseRate] = React.useState(15);
  const [planId, setPlanId] = React.useState<MonthlyPlanId>("growth");
  const [metric, setMetric] = React.useState<Metric>("meetings");

  const r = React.useMemo(
    () =>
      projectRoi({
        industry,
        companySize,
        salesCycleMonths: salesCycle,
        dealValue,
        closeRatePercent: closeRate,
        planId,
      }),
    [industry, companySize, salesCycle, dealValue, closeRate, planId]
  );

  const value = (q: { meetings: number; pipeline: number; revenue: number; costPerMeeting: number }) =>
    metric === "meetings" ? q.meetings : metric === "pipeline" ? q.pipeline : metric === "revenue" ? q.revenue : q.costPerMeeting;
  const fmt = (n: number) => (metric === "meetings" ? Math.round(n).toLocaleString("en-US") : formatMoneyShort(n));
  const max = Math.max(1, ...r.years.flatMap((y) => y.quarters.map(value)));
  const yearTotal = (y: (typeof r.years)[number]) =>
    metric === "meetings" ? y.meetings : metric === "pipeline" ? y.pipeline : metric === "revenue" ? y.revenue : y.costPerMeeting;
  const currentMetric = metrics.find((m) => m.id === metric)!;

  const label = "text-[16px] font-semibold text-foreground";
  const chip = (active: boolean) =>
    cn(
      "rounded-xl border px-3.5 py-2.5 text-[15px] font-medium transition-colors",
      active ? "border-accent bg-blue-tint text-foreground" : "border-border-light text-foreground/75 hover:border-foreground/30"
    );

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Inputs: three short steps */}
      <div className="space-y-4 lg:col-span-5">
        <StepCard n={1} title="Your business" hint="Who do you sell to?">
          <fieldset>
            <legend className={label}>Industry</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {INDUSTRIES.map((i) => (
                <button key={i.id} type="button" aria-pressed={industry === i.id} onClick={() => setIndustry(i.id)} className={chip(industry === i.id)}>
                  {i.label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-6">
            <legend className={label}>Size of companies you sell to</legend>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {COMPANY_SIZES.map((s) => (
                <button key={s.id} type="button" aria-pressed={companySize === s.id} onClick={() => setCompanySize(s.id)} className={cn(chip(companySize === s.id), "px-2 text-[14px]")}>
                  {s.label}
                </button>
              ))}
            </div>
          </fieldset>
        </StepCard>

        <StepCard n={2} title="Your deals" hint="Rough numbers are fine.">
          <label htmlFor="roi-deal" className={label}>Average deal value (USD, first year)</label>
          <div className="relative mt-3">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[18px] font-semibold text-foreground/50">$</span>
            <input
              id="roi-deal"
              type="number"
              inputMode="numeric"
              min={0}
              step={500}
              value={dealValue}
              onChange={(e) => setDealValue(Number(e.target.value) || 0)}
              className="h-14 w-full rounded-xl border border-border-light bg-white pl-9 pr-4 text-[20px] font-bold text-foreground focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15"
            />
          </div>
          <div className="mt-2.5 grid grid-cols-4 gap-2">
            {dealPresets.map((d) => (
              <button key={d} type="button" onClick={() => setDealValue(d)} className={cn(chip(dealValue === d), "px-1 py-1.5 text-[14px]")}>
                ${d / 1000}k
              </button>
            ))}
          </div>

          <div className="mt-6">
            <div className="flex items-baseline justify-between">
              <label htmlFor="roi-close" className={label}>Close rate on meetings</label>
              <span className="rounded-lg bg-blue-tint px-2.5 py-1 text-[16px] font-bold text-accent">{closeRate}%</span>
            </div>
            <input id="roi-close" type="range" min={5} max={50} step={1} value={closeRate} onChange={(e) => setCloseRate(Number(e.target.value))} className="mt-3 w-full accent-[var(--color-blue)]" />
            <div className="flex justify-between text-[12px] text-foreground/45"><span>5%</span><span>50%</span></div>
          </div>

          <div className="mt-5">
            <div className="flex items-baseline justify-between">
              <label htmlFor="roi-cycle" className={label}>Average sales cycle</label>
              <span className="rounded-lg bg-blue-tint px-2.5 py-1 text-[16px] font-bold text-accent">
                {salesCycle} {salesCycle === 1 ? "month" : "months"}
              </span>
            </div>
            <input id="roi-cycle" type="range" min={1} max={12} step={1} value={salesCycle} onChange={(e) => setSalesCycle(Number(e.target.value))} className="mt-3 w-full accent-[var(--color-blue)]" />
            <div className="flex justify-between text-[12px] text-foreground/45"><span>1 month</span><span>12 months</span></div>
          </div>
        </StepCard>

        <StepCard n={3} title="Your package" hint="Monthly plan after the pilot.">
          <div className="grid grid-cols-2 gap-3">
            {(
              [
                { id: "growth", name: "Growth", price: "$900/mo", vol: "600 prospects/mo", tag: "Recommended" },
                { id: "scale", name: "Scale", price: "$1,500/mo", vol: "1,000 prospects/mo", tag: "Dedicated SDR" },
              ] as const
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={planId === p.id}
                onClick={() => setPlanId(p.id)}
                className={cn(
                  "relative rounded-2xl border-2 p-4 text-left transition-colors",
                  planId === p.id ? "border-accent bg-blue-tint" : "border-border-light hover:border-foreground/30"
                )}
              >
                <span className="text-[12px] font-bold text-accent">{p.tag}</span>
                <span className="mt-1 block font-display text-xl font-bold text-foreground">{p.name}</span>
                <span className="block text-[15px] font-semibold text-foreground/80">{p.price}</span>
                <span className="block text-[13px] text-foreground/55">{p.vol}</span>
              </button>
            ))}
          </div>
        </StepCard>
      </div>

      {/* Results */}
      <div className="flex flex-col gap-6 lg:col-span-7">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent via-[#0a4fe0] to-ink p-8 text-white sm:p-10">
          <div aria-hidden="true" className="rdx-grid absolute inset-0 opacity-20" />
          <div className="relative">
            <p className="text-[15px] font-semibold text-white/75">Estimated revenue over 3 years</p>
            <p className="mt-2 font-display text-6xl font-extrabold tracking-[-0.03em] sm:text-7xl">{formatMoneyShort(r.totalRevenue)}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/15 px-4 py-2 text-[15px] font-semibold">
                Return on investment: <strong className={r.totalRoiPercent >= 0 ? "text-emerald-300" : "text-amber-300"}>{Math.round(r.totalRoiPercent)}%</strong>
              </span>
              <span className="rounded-full bg-white/15 px-4 py-2 text-[15px] font-semibold">
                {Math.round(r.years.reduce((a, y) => a + y.meetings, 0))} meetings in 3 years
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border-light bg-white p-6">
            <p className="text-[14px] text-foreground/60">Yearly investment</p>
            <p className="mt-1 font-display text-3xl font-extrabold tracking-tight">{formatMoneyShort(r.yearlyInvestment)}</p>
            <p className="mt-1 text-[13px] text-foreground/55">{formatMoneyShort(r.monthlyPrice)} a month</p>
          </div>
          <div className="rounded-2xl border border-border-light bg-white p-6">
            <p className="text-[14px] text-foreground/60">Meetings in year 1</p>
            <p className="mt-1 font-display text-3xl font-extrabold tracking-tight text-foreground">{Math.round(r.years[0].meetings)}</p>
            <p className="mt-1 text-[13px] text-foreground/55">{formatMoneyShort(r.years[0].costPerMeeting)} per meeting</p>
          </div>
          <div className="rounded-2xl border border-border-light bg-white p-6">
            <p className="text-[14px] text-foreground/60">Pipeline in year 1</p>
            <p className="mt-1 font-display text-3xl font-extrabold tracking-tight text-foreground">{formatMoneyShort(r.years[0].pipeline)}</p>
            <p className="mt-1 text-[13px] text-foreground/55">meetings × deal value</p>
          </div>
        </div>

        <div className="rounded-3xl border border-border-light bg-white p-6 sm:p-8">
          <div role="tablist" aria-label="Metric" className="flex flex-wrap gap-2">
            {metrics.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={metric === m.id}
                onClick={() => setMetric(m.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-[15px] font-semibold transition-colors",
                  metric === m.id ? "bg-ink text-white" : "bg-paper text-foreground/70 hover:text-foreground"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>
          <p className="mt-4 text-[15px] text-foreground/60">{currentMetric.help}</p>

          <div className="mt-6 grid grid-cols-3 gap-4 sm:gap-6">
            {r.years.map((y, yi) => (
              <div key={yi}>
                <p className="text-[14px] text-foreground/55">Year {yi + 1}</p>
                <p className="font-display text-2xl font-extrabold tracking-tight text-foreground">
                  {metric === "costPerMeeting" ? formatMoneyShort(yearTotal(y)) : fmt(yearTotal(y))}
                </p>
                <div className="mt-4 flex h-40 items-end gap-1.5 border-b border-border-light">
                  {y.quarters.map((q, qi) => {
                    const v = value(q);
                    return (
                      <div key={qi} className="flex h-full flex-1 flex-col justify-end">
                        <span className="mb-1 hidden text-center text-[11px] font-medium text-foreground/60 sm:block">{fmt(v)}</span>
                        <div
                          className={cn("w-full rounded-t-md transition-[height] duration-300", yi === 0 ? "bg-accent/60" : yi === 1 ? "bg-accent/80" : "bg-accent")}
                          style={{ height: `${Math.max(2, (v / max) * 100)}%` }}
                          title={`Q${qi + 1}: ${fmt(v)}`}
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="mt-1.5 flex gap-1.5 text-center text-[12px] text-foreground/50">
                  {[1, 2, 3, 4].map((n) => (
                    <span key={n} className="flex-1">Q{n}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {r.years.map((y, yi) => (
            <div key={yi} className="rounded-2xl border border-border-light bg-white p-5">
              <p className="text-[14px] text-foreground/60">ROI, year {yi + 1}</p>
              <p className={cn("mt-1 font-display text-3xl font-extrabold tracking-tight", y.roiPercent >= 0 ? "text-verified" : "text-warning")}>
                {Math.round(y.roiPercent)}%
              </p>
              <p className="mt-1 text-[13px] text-foreground/55">{formatMoneyShort(y.revenue)} revenue</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-5 rounded-2xl bg-paper p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex gap-2.5 text-[14px] leading-relaxed text-foreground/65">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            Estimates from your inputs and a {r.baseMeetingRate.toFixed(2)}% starting meeting rate on{" "}
            {r.prospectsPerMonth.toLocaleString("en-US")} researched prospects a month, improving as the campaign matures. Not a
            guarantee of results.
          </p>
          <Link
            href="/contact"
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-md bg-accent px-6 text-[15px] font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Review my numbers on a call <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function StepCard({ n, title, hint, children }: { n: number; title: string; hint: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-border-light bg-white p-6 shadow-[0_20px_50px_-40px_rgb(11_95_255/0.5)] sm:p-7">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-display text-[15px] font-bold text-white">{n}</span>
        <div>
          <p className="font-display text-xl font-bold leading-tight text-foreground">{title}</p>
          <p className="text-[14px] text-foreground/55">{hint}</p>
        </div>
      </div>
      {children}
    </section>
  );
}
