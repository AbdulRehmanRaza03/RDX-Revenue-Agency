import { fail, json, readJson, sameOrigin, str } from "@/lib/server/api";
import { audit, currentRequestInfo, getSession } from "@/lib/server/auth";
import { run } from "@/lib/server/db";

const STATUSES = ["new", "contacted", "qualified", "won", "lost", "spam"];

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!sameOrigin(req)) return fail("Bad request.", 403);
  const session = await getSession();
  if (!session) return fail("Not signed in.", 401);
  const id = Number((await ctx.params).id);
  const body = await readJson<Record<string, unknown>>(req);
  if (!body || !Number.isInteger(id)) return fail("Bad request.");

  if (typeof body.status === "string") {
    if (!STATUSES.includes(body.status)) return fail("Unknown status.");
    await run("UPDATE leads SET status = ? WHERE id = ?", [body.status, id]);
    await audit(session.admin.email, "lead_status", `Lead #${id} → ${body.status}`, await currentRequestInfo());
  }
  if (typeof body.notes === "string") {
    await run("UPDATE leads SET notes = ? WHERE id = ?", [str(body.notes, 5000), id]);
    await audit(session.admin.email, "lead_notes", `Lead #${id} notes updated`, await currentRequestInfo());
  }
  return json({ ok: true });
}

export async function DELETE(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!sameOrigin(req)) return fail("Bad request.", 403);
  const session = await getSession();
  if (!session) return fail("Not signed in.", 401);
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) return fail("Bad request.");
  await run("DELETE FROM leads WHERE id = ?", [id]);
  await audit(session.admin.email, "lead_deleted", `Lead #${id} deleted`, await currentRequestInfo());
  return json({ ok: true });
}
