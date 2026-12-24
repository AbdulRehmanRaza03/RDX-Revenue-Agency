import "server-only";
import { cacheLife, cacheTag, revalidateTag } from "next/cache";
import { databaseConfigured, query, run } from "@/lib/server/db";

export const REVIEW_STATUSES = ["pending", "approved", "rejected"] as const;
export type ReviewStatus = (typeof REVIEW_STATUSES)[number];

export interface ReviewRow {
  id: number;
  created_at: number;
  source: "admin" | "client";
  status: ReviewStatus;
  full_name: string;
  role: string | null;
  company: string | null;
  country: string | null;
  rating: number | null;
  quote: string;
  email: string | null;
  service: string | null;
  consent: number;
  featured: number;
  approved_at: number | null;
}

/** A review as it may be shown publicly: no email, no internal fields. */
export interface PublicReview {
  id: number;
  name: string;
  role: string;
  company: string;
  country: string | null;
  rating: number | null;
  quote: string;
  service: string | null;
}

const PUBLIC_COLUMNS = "id, full_name, role, company, country, rating, quote, service";

function toPublic(r: Record<string, unknown>): PublicReview {
  return {
    id: Number(r.id),
    name: String(r.full_name),
    role: r.role ? String(r.role) : "",
    company: r.company ? String(r.company) : "",
    country: r.country ? String(r.country) : null,
    rating: r.rating == null ? null : Number(r.rating),
    quote: String(r.quote),
    service: r.service ? String(r.service) : null,
  };
}

/**
 * Approved reviews with publishing consent, featured first. Returns an empty
 * list when no database is configured or it cannot be reached, so public pages
 * never break because of the review store.
 */
export async function approvedReviews(limit = 60): Promise<PublicReview[]> {
  if (!databaseConfigured()) return [];
  try {
    const rows = await query(
      `SELECT ${PUBLIC_COLUMNS} FROM reviews WHERE status = 'approved' AND consent = 1
       ORDER BY featured DESC, approved_at DESC LIMIT ?`,
      [limit]
    );
    return rows.map(toPublic);
  } catch (err) {
    console.error("[reviews] read failed", err);
    return [];
  }
}

/** Cached copy for public pages. Refreshed hourly, or right away when the owner changes a review. */
export async function publishedReviews(): Promise<PublicReview[]> {
  "use cache";
  cacheTag("reviews");
  cacheLife("hours");
  return approvedReviews();
}

/** Call after any change so public pages show the new state on the next visit. */
export function refreshPublishedReviews() {
  revalidateTag("reviews", "max");
}

export async function allReviews(status?: ReviewStatus): Promise<ReviewRow[]> {
  const rows = status
    ? await query<ReviewRow>("SELECT * FROM reviews WHERE status = ? ORDER BY created_at DESC LIMIT 500", [status])
    : await query<ReviewRow>("SELECT * FROM reviews ORDER BY created_at DESC LIMIT 500");
  return rows.map((r) => ({ ...r, id: Number(r.id), featured: Number(r.featured), consent: Number(r.consent) }));
}

export async function reviewCounts(): Promise<Record<string, number>> {
  const rows = await query<{ status: string; n: number }>("SELECT status, COUNT(*) AS n FROM reviews GROUP BY status");
  return Object.fromEntries(rows.map((r) => [r.status, Number(r.n)]));
}

export interface NewReview {
  source: "admin" | "client";
  status: ReviewStatus;
  full_name: string;
  role: string | null;
  company: string | null;
  country: string | null;
  rating: number | null;
  quote: string;
  email: string | null;
  service: string | null;
  consent: boolean;
  visitor_id: string | null;
}

export async function insertReview(r: NewReview) {
  const now = Date.now();
  const res = await run(
    `INSERT INTO reviews (created_at, source, status, full_name, role, company, country, rating, quote, email, service,
       consent, visitor_id, approved_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      now,
      r.source,
      r.status,
      r.full_name,
      r.role,
      r.company,
      r.country,
      r.rating,
      r.quote,
      r.email,
      r.service,
      r.consent ? 1 : 0,
      r.visitor_id,
      r.status === "approved" ? now : null,
    ]
  );
  return Number(res.lastInsertRowid);
}

/** Submissions from one visitor in the last 24 hours, for rate limiting. */
export async function recentSubmissions(visitorId: string): Promise<number> {
  const rows = await query<{ n: number }>(
    "SELECT COUNT(*) AS n FROM reviews WHERE visitor_id = ? AND created_at > ?",
    [visitorId, Date.now() - 86_400_000]
  );
  return Number(rows[0]?.n ?? 0);
}

/** Validates and trims review input. Returns an error message or the clean fields. */
export function cleanReviewInput(body: Record<string, unknown>) {
  const s = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const full_name = s(body.full_name, 120);
  const quote = s(body.quote, 1500);
  const ratingNum = Number(body.rating);
  const rating = Number.isInteger(ratingNum) && ratingNum >= 1 && ratingNum <= 5 ? ratingNum : null;
  const email = s(body.email, 200);
  if (full_name.length < 2) return { error: "Please enter your full name." } as const;
  if (quote.length < 20) return { error: "Please write at least a couple of sentences (20+ characters)." } as const;
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Please enter a valid email address." } as const;
  return {
    value: {
      full_name,
      quote,
      rating,
      email: email || null,
      role: s(body.role, 120) || null,
      company: s(body.company, 160) || null,
      country: s(body.country, 80) || null,
      service: s(body.service, 120) || null,
    },
  } as const;
}
