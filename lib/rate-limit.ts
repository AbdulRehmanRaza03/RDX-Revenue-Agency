/**
 * Rate limiting (Section 10.8 / SEC-006).
 *
 * Lightweight in-memory limiter for launch. Tracks recent submissions by IP
 * hash within a window. Suitable for a single-instance deploy (e.g., Vercel
 * serverless is best-effort here); swap for a shared store (Upstash Redis)
 * if multi-instance rate limiting is required.
 */

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

const WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS = 5; // per window

/**
 * Returns true if the caller is within limits, false if rate limited.
 * Uses a simple windowed counter keyed by an opaque identifier (IP hash).
 */
export function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || now >= existing.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  if (existing.count >= MAX_REQUESTS) {
    return false;
  }

  existing.count += 1;
  return true;
}

/**
 * A stable, non-reversible hash of an IP-like string for storage.
 * Used only as a rate-limit key; not stored with lead data by default.
 */
export async function hashIp(ip: string): Promise<string> {
  const data = new TextEncoder().encode(ip);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
