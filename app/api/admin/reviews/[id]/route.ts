import { fail, json, readJson, sameOrigin } from "@/lib/server/api";
import { audit, currentRequestInfo, getSession } from "@/lib/server/auth";
import { run } from "@/lib/server/db";
import { REVIEW_STATUSES, cleanReviewInput, refreshPublishedReviews } from "@/lib/server/reviews";

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!sameOrigin(req)) return fail("Bad request.", 403);
  const session = await getSession();
  if (!session) return fail("Not signed in.", 401);
  const id = Number((await ctx.params).id);
  const body = await readJson<Record<string, unknown>>(req, 10_000);
  if (!body || !Number.isInteger(id)) return fail("Bad request.");
  const info = await currentRequestInfo();

  if (typeof body.status === "string") {
    if (!(REVIEW_STATUSES as readonly string[]).includes(body.status)) return fail("Unknown status.");
    await run(
      "UPDATE reviews SET status = ?, approved_at = CASE WHEN ? = 'approved' THEN ? ELSE approved_at END WHERE id = ?",
      [body.status, body.status, Date.now(), id]
    );
    await audit(session.admin.email, "review_status", `Review #${id} → ${body.status}`, info);
  }
  if (typeof body.featured === "boolean") {
    await run("UPDATE reviews SET featured = ? WHERE id = ?", [body.featured ? 1 : 0, id]);
    await audit(session.admin.email, "review_featured", `Review #${id} featured: ${body.featured}`, info);
  }
  if (body.edit && typeof body.edit === "object") {
    const clean = cleanReviewInput(body.edit as Record<string, unknown>);
    if ("error" in clean) return fail(clean.error ?? "Invalid review.");
    const v = clean.value;
    await run(
      `UPDATE reviews SET full_name = ?, role = ?, company = ?, country = ?, rating = ?, quote = ?, service = ? WHERE id = ?`,
      [v.full_name, v.role, v.company, v.country, v.rating, v.quote, v.service, id]
    );
    await audit(session.admin.email, "review_edited", `Review #${id} edited`, info);
  }
  refreshPublishedReviews();
  return json({ ok: true });
}

export async function DELETE(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!sameOrigin(req)) return fail("Bad request.", 403);
  const session = await getSession();
  if (!session) return fail("Not signed in.", 401);
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) return fail("Bad request.");
  await run("DELETE FROM reviews WHERE id = ?", [id]);
  await audit(session.admin.email, "review_deleted", `Review #${id} deleted`, await currentRequestInfo());
  refreshPublishedReviews();
  return json({ ok: true });
}
