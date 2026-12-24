import { fail, json, readJson, sameOrigin } from "@/lib/server/api";
import { audit, currentRequestInfo, getSession } from "@/lib/server/auth";
import { cleanReviewInput, insertReview, refreshPublishedReviews } from "@/lib/server/reviews";

/** The owner adds a review received from a client (by email, WhatsApp, a call). */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Bad request.", 403);
  const session = await getSession();
  if (!session) return fail("Not signed in.", 401);
  const body = await readJson<Record<string, unknown>>(req, 10_000);
  if (!body) return fail("Bad request.");
  if (body.consent !== true) return fail("Confirm that the client agreed to publish this review.");
  const clean = cleanReviewInput(body);
  if ("error" in clean) return fail(clean.error ?? "Invalid review.");
  const publish = body.publish !== false;
  const id = await insertReview({
    ...clean.value,
    source: "admin",
    status: publish ? "approved" : "pending",
    consent: true,
    visitor_id: null,
  });
  await audit(session.admin.email, "review_added", `Review #${id} (${clean.value.full_name})`, await currentRequestInfo());
  refreshPublishedReviews();
  return json({ ok: true, id });
}
