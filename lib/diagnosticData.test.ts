import { describe, it, expect } from "vitest";
import {
  challenges,
  getRecommendations,
  MAX_CHALLENGES,
  MIN_CHALLENGES,
} from "@/lib/diagnosticData";

/**
 * Diagnostic mapping tests (TEST-004 / DIAG-003).
 * Recommendation is deterministic — derived solely from selected challenge IDs.
 */

describe("diagnosticData", () => {
  it("has exactly 8 challenges", () => {
    expect(challenges).toHaveLength(8);
  });

  it("has unique challenge IDs", () => {
    const ids = challenges.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("returns recommendations for the selected challenge IDs in order", () => {
    const recs = getRecommendations(["c1", "c4"]);
    expect(recs).toHaveLength(2);
    // c1 → ICP framework, c4 → research expansion (Section 8.9)
    expect(recs[0]).toContain("ICP");
    expect(recs[1]).toContain("research");
  });

  it("returns an empty array for no challenges", () => {
    expect(getRecommendations([])).toEqual([]);
  });

  it("filters out unknown challenge IDs", () => {
    const recs = getRecommendations(["c1", "unknown" as never]);
    expect(recs).toHaveLength(1);
  });

  it("enforces min/max challenge limits", () => {
    expect(MIN_CHALLENGES).toBe(1);
    expect(MAX_CHALLENGES).toBe(3);
  });

  it("every challenge maps to a non-empty recommendation", () => {
    for (const c of challenges) {
      expect(c.recommendation.length).toBeGreaterThan(0);
    }
  });
});
