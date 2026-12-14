import { pricingPackages, type PricingPackage } from "@/lib/pricing";

export type ScenarioId = "cautious" | "expected" | "optimistic";
export type CalculatorPackageId = "pilot" | "growth" | "scale";

export interface ScenarioPreset {
  id: ScenarioId;
  label: string;
  meetingRatePercent: number;
  closeRatePercent: number;
}

export const SCENARIO_PRESETS: Record<ScenarioId, ScenarioPreset> = {
  cautious: {
    id: "cautious",
    label: "Cautious",
    meetingRatePercent: 0.5,
    closeRatePercent: 10,
  },
  expected: {
    id: "expected",
    label: "Expected",
    meetingRatePercent: 1.0,
    closeRatePercent: 20,
  },
  optimistic: {
    id: "optimistic",
    label: "Optimistic",
    meetingRatePercent: 1.5,
    closeRatePercent: 25,
  },
};

export interface CalculatorInput {
  dealValue: number;
  packageId: CalculatorPackageId;
  meetingRatePercent: number;
  closeRatePercent: number;
}

export interface CalculatorResult {
  dealValue: number;
  pkg: PricingPackage;
  meetingRatePercent: number;
  closeRatePercent: number;
  meetingsPerMonth: number;
  clientsPerMonth: number;
  threeMonthRevenue: number;
  threeMonthCost: number;
  costWindowLabel: string;
  breakEvenDeals: number | null;
  monthsToBreakEven: number | null;
  isLowDealValue: boolean;
  recommendation: string;
}

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value) || Number.isNaN(value)) {
    return min;
  }
  return Math.min(max, Math.max(min, value));
}

export function formatUsd(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, amount) : 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(safe);
}

export function getCalculatorPackages(): PricingPackage[] {
  return pricingPackages.filter(
    (p): p is PricingPackage =>
      p.id === "pilot" || p.id === "growth" || p.id === "scale"
  );
}

export function calculateBreakEvenPlan(input: CalculatorInput): CalculatorResult {
  const dealValue = clampNumber(input.dealValue, 0, 10_000_000);
  const meetingRatePercent = clampNumber(input.meetingRatePercent, 0, 100);
  const closeRatePercent = clampNumber(input.closeRatePercent, 0, 100);

  const packages = getCalculatorPackages();
  const pkg =
    packages.find((p) => p.id === input.packageId) ?? packages[0];

  const meetingsPerMonth = pkg.prospectVolume * (meetingRatePercent / 100);
  const clientsPerMonth = meetingsPerMonth * (closeRatePercent / 100);
  const threeMonthRevenue = clientsPerMonth * 3 * dealValue;

  const threeMonthCost = pkg.isOneTime
    ? pkg.numericPrice
    : pkg.numericPrice * 3;

  const costWindowLabel = pkg.isOneTime
    ? `${pkg.name} (${formatUsd(threeMonthCost)})`
    : `${pkg.name} for 3 months (${formatUsd(threeMonthCost)})`;

  const breakEvenDeals =
    dealValue > 0 ? Math.ceil(threeMonthCost / dealValue) : null;

  const monthsToBreakEven =
    breakEvenDeals !== null && clientsPerMonth > 0
      ? breakEvenDeals / clientsPerMonth
      : null;

  const isLowDealValue = dealValue < 1000;

  let recommendation = "";
  if (dealValue === 0) {
    recommendation =
      "Enter your average first-year deal value to see break-even timing.";
  } else if (isLowDealValue) {
    recommendation =
      "At deal values under $1,000, cold outbound rarely pays back its cost — inbound or lower-cost channels usually fit better.";
  } else if (dealValue < 3500) {
    recommendation =
      "With a smaller deal size, start with the 30-Day Pilot ($500) to test reply and meeting rates before committing monthly.";
  } else if (
    pkg.id === "pilot" &&
    dealValue >= 6000 &&
    monthsToBreakEven !== null &&
    monthsToBreakEven <= 2
  ) {
    recommendation =
      "Your deal size supports outbound well — starting with the Pilot or moving into Growth ($900/mo) is reasonable once messaging is validated.";
  } else if (monthsToBreakEven !== null && monthsToBreakEven > 6) {
    recommendation =
      "Break-even takes over 6 months under these assumptions; validate targeting with the 30-Day Pilot ($500) first.";
  } else if (pkg.id === "scale" && dealValue < 6000) {
    recommendation =
      "At this deal value, Growth ($900/mo) or Pilot ($500) offers a shorter payback window than Scale.";
  } else {
    recommendation =
      "These numbers suggest a workable payback window; start with a Pilot or Growth scope depending on your sales capacity.";
  }

  return {
    dealValue,
    pkg,
    meetingRatePercent,
    closeRatePercent,
    meetingsPerMonth,
    clientsPerMonth,
    threeMonthRevenue,
    threeMonthCost,
    costWindowLabel,
    breakEvenDeals,
    monthsToBreakEven,
    isLowDealValue,
    recommendation,
  };
}
