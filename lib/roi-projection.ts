import { pricingPackages } from "@/lib/pricing";

/**
 * Three-year ROI projection for an RDX outbound campaign.
 *
 * Model (all assumptions are shown on the page and are estimates, not
 * guarantees):
 *  - Meetings per month = researched prospects per month × meeting rate.
 *  - Meeting rate starts from an industry baseline, adjusted for the size of
 *    the companies targeted, and improves as the campaign matures (better
 *    targeting and copy from each round of testing).
 *  - Pipeline value = meetings × average deal value.
 *  - Revenue: meetings convert at the close rate, after the sales cycle.
 *  - ROI per year = (revenue − cost) ÷ cost.
 */

export type IndustryId = "saas" | "it-services" | "software-dev" | "b2b-services" | "other";
export type CompanySizeId = "small" | "mid" | "enterprise";
export type MonthlyPlanId = "growth" | "scale";

export const INDUSTRIES: { id: IndustryId; label: string; meetingRate: number }[] = [
  { id: "saas", label: "SaaS", meetingRate: 1.0 },
  { id: "it-services", label: "IT services", meetingRate: 1.2 },
  { id: "software-dev", label: "Software development", meetingRate: 1.1 },
  { id: "b2b-services", label: "B2B services", meetingRate: 0.9 },
  { id: "other", label: "Other B2B", meetingRate: 0.8 },
];

export const COMPANY_SIZES: { id: CompanySizeId; label: string; factor: number }[] = [
  { id: "small", label: "Small (1–50)", factor: 1.15 },
  { id: "mid", label: "Mid-size (51–1,000)", factor: 1.0 },
  { id: "enterprise", label: "Enterprise (1,000+)", factor: 0.75 },
];

/** Campaign maturity: meeting-rate multiplier per quarter, years 1–3. */
export const RAMP: number[][] = [
  [0.6, 0.8, 0.95, 1.0],
  [1.05, 1.05, 1.1, 1.1],
  [1.1, 1.15, 1.15, 1.2],
];

export interface RoiInput {
  industry: IndustryId;
  companySize: CompanySizeId;
  salesCycleMonths: number;
  dealValue: number;
  closeRatePercent: number;
  planId: MonthlyPlanId;
}

export interface QuarterRow {
  meetings: number;
  pipeline: number;
  revenue: number;
  cost: number;
  costPerMeeting: number;
}

export interface YearRow {
  quarters: QuarterRow[];
  meetings: number;
  pipeline: number;
  revenue: number;
  cost: number;
  costPerMeeting: number;
  roiPercent: number;
}

export interface RoiResult {
  monthlyPrice: number;
  prospectsPerMonth: number;
  baseMeetingRate: number;
  yearlyInvestment: number;
  years: YearRow[];
  totalRevenue: number;
  totalCost: number;
  totalRoiPercent: number;
}

const clamp = (v: number, min: number, max: number) =>
  Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : min;

export function projectRoi(input: RoiInput): RoiResult {
  const plan = pricingPackages.find((p) => p.id === input.planId) ?? pricingPackages[1];
  const monthlyPrice = plan.numericPrice;
  const prospects = plan.prospectVolume;
  const industry = INDUSTRIES.find((i) => i.id === input.industry) ?? INDUSTRIES[0];
  const size = COMPANY_SIZES.find((s) => s.id === input.companySize) ?? COMPANY_SIZES[1];
  const cycle = Math.round(clamp(input.salesCycleMonths, 0, 24));
  const dealValue = clamp(input.dealValue, 0, 10_000_000);
  const closeRate = clamp(input.closeRatePercent, 0, 100) / 100;
  const baseRate = (industry.meetingRate * size.factor) / 100;

  // Month-by-month meetings for 36 months.
  const monthlyMeetings: number[] = [];
  for (let m = 0; m < 36; m++) {
    const year = Math.floor(m / 12);
    const quarter = Math.floor((m % 12) / 3);
    monthlyMeetings.push(prospects * baseRate * RAMP[year][quarter]);
  }
  // Revenue lands `cycle` months after the meeting.
  const monthlyRevenue = new Array(36).fill(0) as number[];
  monthlyMeetings.forEach((mtg, m) => {
    const landing = m + cycle;
    if (landing < 36) monthlyRevenue[landing] += mtg * closeRate * dealValue;
  });

  const years: YearRow[] = [0, 1, 2].map((y) => {
    const quarters: QuarterRow[] = [0, 1, 2, 3].map((q) => {
      const start = y * 12 + q * 3;
      const meetings = monthlyMeetings.slice(start, start + 3).reduce((a, b) => a + b, 0);
      const revenue = monthlyRevenue.slice(start, start + 3).reduce((a, b) => a + b, 0);
      const cost = monthlyPrice * 3;
      return {
        meetings,
        pipeline: meetings * dealValue,
        revenue,
        cost,
        costPerMeeting: meetings > 0 ? cost / meetings : 0,
      };
    });
    const meetings = quarters.reduce((a, q) => a + q.meetings, 0);
    const revenue = quarters.reduce((a, q) => a + q.revenue, 0);
    const cost = monthlyPrice * 12;
    return {
      quarters,
      meetings,
      pipeline: meetings * dealValue,
      revenue,
      cost,
      costPerMeeting: meetings > 0 ? cost / meetings : 0,
      roiPercent: cost > 0 ? ((revenue - cost) / cost) * 100 : 0,
    };
  });

  const totalRevenue = years.reduce((a, y) => a + y.revenue, 0);
  const totalCost = years.reduce((a, y) => a + y.cost, 0);

  return {
    monthlyPrice,
    prospectsPerMonth: prospects,
    baseMeetingRate: baseRate * 100,
    yearlyInvestment: monthlyPrice * 12,
    years,
    totalRevenue,
    totalCost,
    totalRoiPercent: totalCost > 0 ? ((totalRevenue - totalCost) / totalCost) * 100 : 0,
  };
}

export function formatMoneyShort(n: number): string {
  const v = Math.max(0, n);
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(v >= 10_000_000 ? 0 : 1)}M`;
  if (v >= 10_000) return `$${Math.round(v / 1000)}K`;
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(v);
}
