import { describe, it, expect } from "vitest";
import { checkRateLimit, hashIp } from "@/lib/rate-limit";

/**
 * Rate limiting tests (TEST-009 / SEC-006).
 */

describe("rate-limit", () => {
  it("allows requests within the limit", () => {
    // First 5 requests should pass.
    for (let i = 0; i < 5; i++) {
      expect(checkRateLimit("test-key")).toBe(true);
    }
  });

  it("blocks requests beyond the limit", () => {
    // Exhaust the limit.
    for (let i = 0; i < 5; i++) {
      checkRateLimit("blocked-key");
    }
    // The 6th should be blocked.
    expect(checkRateLimit("blocked-key")).toBe(false);
  });

  it("treats different keys independently", () => {
    expect(checkRateLimit("key-a")).toBe(true);
    expect(checkRateLimit("key-b")).toBe(true);
  });

  it("produces a stable, 64-char SHA-256 hash", async () => {
    const hash = await hashIp("192.168.1.1");
    expect(hash).toMatch(/^[0-9a-f]{64}$/);
  });

  it("produces different hashes for different inputs", async () => {
    const a = await hashIp("192.168.1.1");
    const b = await hashIp("192.168.1.2");
    expect(a).not.toBe(b);
  });
});
