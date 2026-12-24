import { json, readJson, sameOrigin } from "@/lib/server/api";
import { audit } from "@/lib/server/auth";
import { databaseConfigured } from "@/lib/server/db";
import { readRequestInfo, visitorId } from "@/lib/server/request-info";
import { cleanReviewInput, insertReview, recentSubmissions } from "@/lib/server/reviews";

/**
 * A client submits a review from /reviews/submit. It is stored as "pending"
 * and never appears on the website until the owner approves it in the admin
 * dashboard. Publishing consent is required.
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ ok: false, error: "Bad request." }, 403);
  if (!databaseConfigured()) return json({ ok: false, error: "Reviews are not available right now." }, 503);
  const body = await readJson<Record<string, unknown>>(req, 10_000);
  if (!body) return json({ ok: false, error: "Bad request." }, 400);
  if (typeof body.website === "string" && body.website.trim()) return json({ ok: true }); // honeypot: bot

  if (body.consent !== true) {
    return json({ ok: false, error: "Please confirm we may publish your review." }, 400);
  }
  const clean = cleanReviewInput(body);
  if ("error" in clean) return json({ ok: false, error: clean.error ?? "Invalid review." }, 400);
  if (!clean.value.email) return json({ ok: false, error: "Please enter your work email so we can verify the review." }, 400);

  const info = readRequestInfo(req.headers);
  const vid = visitorId(info);
  try {
    if ((await recentSubmissions(vid)) >= 3) {
      return json({ ok: false, error: "Thanks! We already received your review today." }, 429);
    }
    const id = await insertReview({
      ...clean.value,
      source: "client",
      status: "pending",
      consent: true,
      visitor_id: vid,
    });
    await audit("website", "review_submitted", `Review #${id} from ${clean.value.full_name}`, { ...info, ip: "" });
    return json({ ok: true });
  } catch (err) {
    console.error("[reviews] write failed", err);
    return json({ ok: false, error: "Something went wrong. Please try again." }, 500);
  }
}
