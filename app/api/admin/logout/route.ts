import { cookies } from "next/headers";
import { fail, json, sameOrigin } from "@/lib/server/api";
import { SESSION_COOKIE, audit, currentRequestInfo, getSession, sessionCookieOptions } from "@/lib/server/auth";
import { run } from "@/lib/server/db";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Bad request.", 403);
  const session = await getSession();
  if (session) {
    await run("DELETE FROM sessions WHERE id = ?", [session.sessionId]);
    await audit(session.admin.email, "logout", null, await currentRequestInfo());
  }
  (await cookies()).set(SESSION_COOKIE, "", sessionCookieOptions(0));
  return json({ ok: true });
}
