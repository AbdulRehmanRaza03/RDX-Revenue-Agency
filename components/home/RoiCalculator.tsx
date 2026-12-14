"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Copy, Info } from "lucide-react";
import {
  calculateBreakEvenPlan,
  formatUsd,
  getCalculatorPackages,
  SCENARIO_PRESETS,
  type CalculatorPackageId,
  type ScenarioId,
} from "@/lib/calculator";

const QUICK_DEAL_VALUES = [3000, 6000, 12000, 25000];

export function RoiCalculator() {
  const packages = React.useMemo(() => getCalculatorPackages(), []);

  const [dealValueInput, setDealValueInput] = React.useState<string>("6000");
  const [packageId, setPackageId] = React.useState<CalculatorPackageId>("growth");
  const [scenario, setScenario] = React.useState<ScenarioId>("expected");
  const [meetingRateInput, setMeetingRateInput] = React.useState<string>(
    String(SCENARIO_PRESETS.expected.meetingRatePercent)
  );
  const [closeRateInput, setCloseRateInput] = React.useState<string>(
    String(SCENARIO_PRESETS.expected.closeRatePercent)
  );
  const [assumptionsOpen, setAssumptionsOpen] = React.useState<boolean>(false);
  const [formulaOpen, setFormulaOpen] = React.useState<boolean>(false);
  const [copied, setCopied] = React.useState<boolean>(false);

  const dealValue = Number(dealValueInput);
  const meetingRate = Number(meetingRateInput);
  const closeRate = Number(closeRateInput);

  const result = React.useMemo(
    () =>
      calculateBreakEvenPlan({
        dealValue: Number.isFinite(dealValue) ? dealValue : 0,
        packageId,
        meetingRatePercent: Number.isFinite(meetingRate) ? meetingRate : 0,
        closeRatePercent: Number.isFinite(closeRate) ? closeRate : 0,
      }),
    [dealValue, packageId, meetingRate, closeRate]
  );

  function handleScenarioSelect(next: ScenarioId) {
    setScenario(next);
    setMeetingRateInput(String(SCENARIO_PRESETS[next].meetingRatePercent));
    setCloseRateInput(String(SCENARIO_PRESETS[next].closeRatePercent));
  }

  function handleAssumptionEdit(
    kind: "meeting" | "close",
    value: string
  ) {
    if (kind === "meeting") setMeetingRateInput(value);
    else setCloseRateInput(value);
  }

  async function handleCopyEstimate() {
    const scenarioLabel = SCENARIO_PRESETS[scenario].label;
    const breakEvenLine =
      result.breakEvenDeals === null
        ? "Break-even: enter a deal value above $0."
        : `Break-even: about ${result.breakEvenDeals} closed deal${result.breakEvenDeals === 1 ? "" : "s"} to cover ${result.costWindowLabel}${
            result.monthsToBreakEven !== null
              ? ` (~${result.monthsToBreakEven.toFixed(1)} months at ${scenarioLabel} assumptions)`
              : ""
          }.`;

    const summary = [
      `RDX Outbound Break-Even Estimate (${scenarioLabel})`,
      `Package: ${result.pkg.name} — ${result.pkg.price} ${result.pkg.billingCycle} (${result.pkg.prospectVolume} prospects/mo)`,
      `Average first-year deal value: ${formatUsd(result.dealValue)}`,
      `Assumptions: ${result.meetingRatePercent}% meeting rate, ${result.closeRatePercent}% close rate (general planning figures, not guarantees)`,
      `Estimated qualified meetings/month: ${result.meetingsPerMonth.toFixed(1)}`,
      `Estimated new clients/month: ${result.clientsPerMonth.toFixed(1)}`,
      `Estimated 3-month revenue window: ${formatUsd(result.threeMonthRevenue)}`,
      breakEvenLine,
      `Note: ${result.recommendation}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const scenarioLabel = SCENARIO_PRESETS[scenario].label;

  return (
    <section
      id="roi-calculator"
      className="border-y border-border-light bg-surface-light py-16 sm:py-24 dark:border-border-dark dark:bg-surface-dark/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Break-Even &amp; Planning Calculator
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            What could outbound be worth to you?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-foreground/75">
            Enter your numbers. We show the math, and when it pays for itself.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Inputs */}
          <div className="flex flex-col gap-6 rounded-2xl border border-border-light bg-background p-6 dark:border-border-dark sm:p-8 lg:col-span-6">
            {/* 1. Average first-year deal value */}
            <div>
              <label
                htmlFor="calc-deal-value"
                className="block text-base font-semibold text-foreground"
              >
                1. Average first-year deal value (USD)
              </label>
              <p className="mt-1 text-sm text-foreground/65">
                What one typical new client pays you in year one.
              </p>

              <div className="relative mt-3">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base font-semibold text-foreground/55"
                >
                  $
                </span>
                <input
                  id="calc-deal-value"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={10000000}
                  step={500}
                  value={dealValueInput}
                  onChange={(e) => setDealValueInput(e.target.value)}
                  className="min-h-11 w-full rounded-xl border border-border-light bg-background py-2.5 pl-8 pr-4 text-base font-semibold text-foreground focus:border-accent focus:outline-hidden dark:border-border-dark"
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {QUICK_DEAL_VALUES.map((val) => {
                  const isActive = Number(dealValueInput) === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setDealValueInput(String(val))}
                      className={`min-h-11 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "border-accent bg-accent/10 text-accent font-semibold"
                          : "border-border-light bg-surface-light text-foreground/75 hover:border-accent/50 dark:border-border-dark dark:bg-surface-dark"
                      }`}
                    >
                      {formatUsd(val)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Package (3 segmented buttons from lib/pricing.ts) */}
            <div className="border-t border-border-light pt-6 dark:border-border-dark">
              <span className="block text-base font-semibold text-foreground">
                2. Package
              </span>
              <p className="mt-1 text-sm text-foreground/65">
                Prices and prospect volumes match our{" "}
                <Link href="/pricing" className="text-accent underline">
                  pricing page
                </Link>
                .
              </p>

              <div
                role="radiogroup"
                aria-label="Select RDX package"
                className="mt-3 grid gap-2.5 sm:grid-cols-3"
              >
                {packages.map((pkg) => {
                  const selected = pkg.id === packageId;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setPackageId(pkg.id as CalculatorPackageId)}
                      className={`flex min-h-11 flex-col items-start justify-between rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                        selected
                          ? "border-accent bg-accent/10 ring-1 ring-accent"
                          : "border-border-light bg-surface-light hover:border-accent/50 dark:border-border-dark dark:bg-surface-dark"
                      }`}
                    >
                      <span className="text-sm font-bold text-foreground">
                        {pkg.name.replace(" Package", "")}
                      </span>
                      <span className="mt-1 text-sm font-semibold text-accent">
                        {pkg.price}{" "}
                        <span className="text-xs font-normal text-foreground/65">
                          {pkg.billingCycle}
                        </span>
                      </span>
                      <span className="mt-1 text-xs text-foreground/65">
                        {pkg.prospectVolume.toLocaleString()} prospects
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Scenarios + Editable Assumptions */}
            <div className="border-t border-border-light pt-6 dark:border-border-dark">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <span className="text-base font-semibold text-foreground">
                  3. Scenario
                </span>
                <span className="text-xs text-foreground/60">
                  General planning assumptions, not RDX results or guarantees.
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Planning scenario"
                className="mt-3 grid grid-cols-3 gap-2 rounded-xl border border-border-light bg-surface-light p-1 dark:border-border-dark dark:bg-surface-dark"
              >
                {(Object.keys(SCENARIO_PRESETS) as ScenarioId[]).map((key) => {
                  const preset = SCENARIO_PRESETS[key];
                  const active = scenario === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleScenarioSelect(key)}
                      className={`min-h-11 rounded-lg px-3 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                        active
                          ? "bg-accent text-white"
                          : "text-foreground/75 hover:text-foreground"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3">
                <button
                  type="button"
                  aria-expanded={assumptionsOpen}
                  onClick={() => setAssumptionsOpen((prev) => !prev)}
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent hover:underline cursor-pointer"
                >
                  <span>Assumptions (edit these)</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      assumptionsOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {assumptionsOpen && (
                  <div className="mt-3 grid gap-4 rounded-xl border border-border-light bg-surface-light p-4 dark:border-border-dark dark:bg-surface-dark sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="calc-meeting-rate"
                        className="block text-sm font-medium text-foreground"
                      >
                        Prospects that become a qualified meeting (%)
                      </label>
                      <input
                        id="calc-meeting-rate"
                        type="number"
                        inputMode="decimal"
                        min={0}
                        max={100}
                        step={0.1}
                        value={meetingRateInput}
                        onChange={(e) =>
                          handleAssumptionEdit("meeting", e.target.value)
                        }
                        className="mt-1.5 min-h-11 w-full rounded-lg border border-border-light bg-background px-3 py-2 text-base font-semibold text-foreground focus:border-accent focus:outline-hidden dark:border-border-dark"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="calc-close-rate"
                        className="block text-sm font-medium text-foreground"
                      >
                        Meetings that become a paying client (%)
                      </label>
                      <input
                        id="calc-close-rate"
                        type="number"
                        inputMode="decimal"
                        min={0}
                        max={100}
                        step={1}
                        value={closeRateInput}
                        onChange={(e) =>
                          handleAssumptionEdit("close", e.target.value)
                        }
                        className="mt-1.5 min-h-11 w-full rounded-lg border border-border-light bg-background px-3 py-2 text-base font-semibold text-foreground focus:border-accent focus:outline-hidden dark:border-border-dark"
                      />
                    </div>
                    <p className="text-xs text-foreground/65 sm:col-span-2">
                      General planning assumptions, not RDX results or guarantees.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Honest Neutral Comparison */}
            <div className="rounded-xl border border-border-light bg-surface-light p-4 dark:border-border-dark dark:bg-surface-dark">
              <p className="text-sm font-semibold text-foreground">
                Why outsource to RDX vs hiring an in-house SDR?
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/70">
                Hiring a full-time SDR involves recruiting time, onboarding,
                data subscriptions, and ongoing payroll before you know whether
                cold outbound fits your offer. Starting with a $500 30-day pilot
                lets you test messaging and prospect response first without
                long-term headcount commitment.
              </p>
            </div>
          </div>

          {/* Right Column: Plain Outputs (sticky on desktop) */}
          <div className="flex flex-col gap-5 rounded-2xl border border-border-light bg-background p-6 dark:border-border-dark sm:p-8 lg:sticky lg:top-24 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-border-light pb-4 dark:border-border-dark">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-foreground/60">
                  Planning Estimate ({scenarioLabel})
                </p>
                <h3 className="mt-0.5 font-display text-xl font-bold text-foreground">
                  Monthly activity &amp; break-even
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCopyEstimate}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border-light bg-surface-light px-3 py-2 text-xs font-semibold text-foreground/80 hover:border-accent hover:text-accent cursor-pointer dark:border-border-dark dark:bg-surface-dark"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-success" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy my estimate</span>
                  </>
                )}
              </button>
            </div>

            {/* Key Outputs Grid */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border-light bg-surface-light p-4 dark:border-border-dark dark:bg-surface-dark">
                <p className="text-sm text-foreground/70">
                  Estimated qualified meetings / month
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-foreground">
                  {result.meetingsPerMonth.toFixed(1)}
                </p>
                <p className="mt-1 text-xs text-foreground/60">
                  {result.pkg.prospectVolume.toLocaleString()} prospects ×{" "}
                  {result.meetingRatePercent}%
                </p>
              </div>

              <div className="rounded-xl border border-border-light bg-surface-light p-4 dark:border-border-dark dark:bg-surface-dark">
                <p className="text-sm text-foreground/70">
                  Estimated new clients / month
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-foreground">
                  {result.clientsPerMonth.toFixed(1)}
                </p>
                <p className="mt-1 text-xs text-foreground/60">
                  {result.clientsPerMonth < 1
                    ? "Less than one deal per month on average"
                    : `${result.closeRatePercent}% close rate assumption`}
                </p>
              </div>
            </div>

            {/* 3-Month Revenue Window */}
            <div className="rounded-xl border border-border-light bg-surface-light p-4 dark:border-border-dark dark:bg-surface-dark">
              <p className="text-sm text-foreground/70">
                Estimated revenue over the following 3 months
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-foreground">
                {formatUsd(result.threeMonthRevenue)}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-foreground/65">
                Deals from outbound usually close 1–3 months after the first
                meeting.
              </p>
            </div>

            {/* Break-Even Card */}
            <div className="rounded-xl border border-accent/40 bg-accent/5 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-accent">
                Break-even point
              </p>
              {result.breakEvenDeals !== null ? (
                <>
                  <p className="mt-1.5 text-base font-semibold leading-snug text-foreground">
                    You need about {result.breakEvenDeals} closed deal
                    {result.breakEvenDeals === 1 ? "" : "s"} to cover the cost
                    of {result.costWindowLabel}.
                  </p>
                  <p className="mt-1.5 text-sm text-foreground/75">
                    {result.monthsToBreakEven !== null
                      ? `At the ${scenarioLabel} scenario this takes roughly ${result.monthsToBreakEven.toFixed(1)} months.`
                      : "Adjust your meeting or close rate assumptions above 0% to see break-even timing."}
                  </p>
                </>
              ) : (
                <p className="mt-1.5 text-sm text-foreground/75">
                  Enter an average deal value above $0 to calculate break-even
                  deals.
                </p>
              )}
            </div>

            {/* Gentle warning for < $1,000 deal value */}
            {result.isLowDealValue && result.dealValue > 0 && (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-foreground">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                  aria-hidden="true"
                />
                <p>
                  With an average deal value under $1,000, cold B2B outbound
                  often does not fit — lower-cost inbound or referral channels
                  may make more sense first.
                </p>
              </div>
            )}

            {/* One-line Logic-Based Recommendation */}
            <p className="text-sm leading-relaxed text-foreground/80">
              <strong className="text-foreground">Suggestion:</strong>{" "}
              {result.recommendation}
            </p>

            {/* Expandable Formula Explanation */}
            <div className="border-t border-border-light pt-4 dark:border-border-dark">
              <button
                type="button"
                aria-expanded={formulaOpen}
                onClick={() => setFormulaOpen((prev) => !prev)}
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-foreground/75 hover:text-accent cursor-pointer"
              >
                <span>How we calculate this</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    formulaOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {formulaOpen && (
                <div className="mt-2 space-y-1.5 rounded-xl border border-border-light bg-surface-light p-4 font-mono text-xs text-foreground/75 dark:border-border-dark dark:bg-surface-dark">
                  <p>
                    meetings_per_month = prospects × (meeting_rate / 100)
                  </p>
                  <p>
                    clients_per_month = meetings_per_month × (close_rate / 100)
                  </p>
                  <p>
                    three_month_revenue = clients_per_month × 3 × deal_value
                  </p>
                  <p>
                    break_even_deals = ceil(package_cost_window / deal_value)
                  </p>
                  <p>
                    months_to_break_even = break_even_deals / clients_per_month
                  </p>
                </div>
              )}
            </div>

            {/* Single Clear CTA */}
            <Link
              href={`/contact?plan=${packageId}`}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              <span>Talk through your numbers (20 min)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
