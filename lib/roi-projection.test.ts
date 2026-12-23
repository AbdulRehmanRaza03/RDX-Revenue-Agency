import { describe, expect, it } from "vitest";
import { projectRoi } from "./roi-projection";

const base = {
  industry: "saas" as const,
  companySize: "mid" as const,
  salesCycleMonths: 3,
  dealValue: 10000,
  closeRatePercent: 20,
  planId: "growth" as const,
};

describe("projectRoi", () => {
  it("charges the plan price for every month of every year", () => {
    const r = projectRoi(base);
    expect(r.yearlyInvestment).toBe(900 * 12);
    r.years.forEach((y) => expect(y.cost).toBe(10800));
  });

  it("ramps meetings up as the campaign matures", () => {
    const r = projectRoi(base);
    const q = r.years[0].quarters;
    expect(q[0].meetings).toBeLessThan(q[3].meetings);
    expect(r.years[2].meetings).toBeGreaterThan(r.years[0].meetings);
  });

  it("delays revenue by the sales cycle", () => {
    const r = projectRoi({ ...base, salesCycleMonths: 6 });
    expect(r.years[0].quarters[0].revenue).toBe(0);
    expect(r.years[0].quarters[1].revenue).toBe(0);
    expect(r.years[0].quarters[2].revenue).toBeGreaterThan(0);
  });

  it("values pipeline as meetings times deal value", () => {
    const r = projectRoi(base);
    expect(r.years[0].pipeline).toBeCloseTo(r.years[0].meetings * 10000);
  });

  it("returns zero revenue when the close rate is zero", () => {
    const r = projectRoi({ ...base, closeRatePercent: 0 });
    expect(r.totalRevenue).toBe(0);
    expect(r.totalRoiPercent).toBe(-100);
  });
});
