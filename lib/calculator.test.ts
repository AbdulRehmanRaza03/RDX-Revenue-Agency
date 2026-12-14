import { describe, it, expect } from "vitest";
import {
  calculateBreakEvenPlan,
  clampNumber,
  formatUsd,
  SCENARIO_PRESETS,
} from "./calculator";

describe("calculator math and formatting", () => {
  it("calculates Expected scenario for Growth package ($900/mo, 600 prospects) at $6,000 deal value", () => {
    const res = calculateBreakEvenPlan({
      dealValue: 6000,
      packageId: "growth",
      meetingRatePercent: SCENARIO_PRESETS.expected.meetingRatePercent,
      closeRatePercent: SCENARIO_PRESETS.expected.closeRatePercent,
    });

    // 600 * 1% = 6 meetings/mo
    expect(res.meetingsPerMonth).toBeCloseTo(6, 5);
    // 6 * 20% = 1.2 clients/mo
    expect(res.clientsPerMonth).toBeCloseTo(1.2, 5);
    // 3 months cost = 900 * 3 = 2700 -> ceil(2700 / 6000) = 1 deal
    expect(res.threeMonthCost).toBe(2700);
    expect(res.breakEvenDeals).toBe(1);
    // 1 / 1.2 = 0.8333 months
    expect(res.monthsToBreakEven).toBeCloseTo(1 / 1.2, 4);
    // 1.2 * 3 * 6000 = 21600
    expect(res.threeMonthRevenue).toBeCloseTo(21600, 5);
    expect(res.isLowDealValue).toBe(false);
  });

  it("handles Pilot one-time cost ($500, 300 prospects) with fractional clients (<1/mo)", () => {
    const res = calculateBreakEvenPlan({
      dealValue: 5000,
      packageId: "pilot",
      meetingRatePercent: 0.5, // 1.5 meetings/mo
      closeRatePercent: 20, // 0.3 clients/mo
    });

    expect(res.threeMonthCost).toBe(500);
    expect(res.meetingsPerMonth).toBeCloseTo(1.5, 5);
    expect(res.clientsPerMonth).toBeCloseTo(0.3, 5);
    expect(res.breakEvenDeals).toBe(1);
    expect(res.monthsToBreakEven).toBeCloseTo(1 / 0.3, 4);
  });

  it("handles zero deal value without NaN or Infinity", () => {
    const res = calculateBreakEvenPlan({
      dealValue: 0,
      packageId: "growth",
      meetingRatePercent: 1,
      closeRatePercent: 20,
    });

    expect(res.breakEvenDeals).toBeNull();
    expect(res.monthsToBreakEven).toBeNull();
    expect(res.threeMonthRevenue).toBe(0);
    expect(res.isLowDealValue).toBe(true);
  });

  it("handles zero conversion rates safely without division by zero", () => {
    const res = calculateBreakEvenPlan({
      dealValue: 6000,
      packageId: "scale",
      meetingRatePercent: 0,
      closeRatePercent: 0,
    });

    expect(res.meetingsPerMonth).toBe(0);
    expect(res.clientsPerMonth).toBe(0);
    expect(res.breakEvenDeals).toBe(1); // ceil(4500 / 6000)
    expect(res.monthsToBreakEven).toBeNull();
  });

  it("clamps negative, NaN, and oversized inputs cleanly", () => {
    expect(clampNumber(Number.NaN, 0, 100)).toBe(0);
    expect(clampNumber(-50, 0, 100)).toBe(0);
    expect(clampNumber(999, 0, 100)).toBe(100);

    const res = calculateBreakEvenPlan({
      dealValue: Number.NaN,
      packageId: "growth",
      meetingRatePercent: -5,
      closeRatePercent: 500,
    });

    expect(res.dealValue).toBe(0);
    expect(res.meetingRatePercent).toBe(0);
    expect(res.closeRatePercent).toBe(100);
    expect(Number.isNaN(res.threeMonthRevenue)).toBe(false);
  });

  it("flags low deal values under $1,000 with an honest outbound fit note", () => {
    const res = calculateBreakEvenPlan({
      dealValue: 600,
      packageId: "pilot",
      meetingRatePercent: 1,
      closeRatePercent: 20,
    });

    expect(res.isLowDealValue).toBe(true);
    expect(res.recommendation.toLowerCase()).toContain("under $1,000");
  });

  it("formats USD currency cleanly with Intl.NumberFormat", () => {
    expect(formatUsd(6000)).toBe("$6,000");
    expect(formatUsd(2700)).toBe("$2,700");
    expect(formatUsd(Number.NaN)).toBe("$0");
  });
});
