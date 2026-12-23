import { fail, json, readJson, sameOrigin, str } from "@/lib/server/api";
import { audit, createSession, currentRequestInfo, getSession, SESSION_COOKIE, SESSION_TTL_MS, sessionCookieOptions } from "@/lib/server/auth";
import { run } from "@/lib/server/db";
import { hashPassword, passwordProblem, verifyPassword } from "@/lib/server/password";
import { verifyTotp } from "@/lib/server/totp";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Bad request.", 403);
  const session = await getSession();
  if (!session) return fail("Not signed in.", 401);
  const { admin } = session;
  const info = await currentRequestInfo();
  const body = await readJson<Record<string, unknown>>(req);
  if (!body) return fail("Bad request.");

  if (body.action === "password") {
    const current = typeof body.current === "string" ? body.current.slice(0, 200) : "";
    const next = typeof body.next === "string" ? body.next.slice(0, 200) : "";
    if (!(await verifyPassword(current, admin.password_hash))) return fail("Current password is not correct.", 401);
    const step = verifyTotp(admin.totp_secret, str(body.code, 10));
    if (step === null || step <= Number(admin.last_totp_step)) return fail("Authenticator code is not correct.", 401);
    const problem = passwordProblem(next);
    if (problem) return fail(problem);
    const now = Date.now();
    await run("UPDATE admins SET password_hash = ?, password_changed_at = ?, last_totp_step = ? WHERE id = ?", [
      await hashPassword(next),
      now,
      step,
      admin.id,
    ]);
    await run("DELETE FROM sessions WHERE admin_id = ?", [admin.id]);
    await audit(admin.email, "password_changed", "All other sessions signed out", info);
    // Keep this browser signed in with a fresh session.
    await new Promise((r) => setTimeout(r, 5));
    const token = await createSession(admin.id, info);
    (await cookies()).set(SESSION_COOKIE, token, sessionCookieOptions(SESSION_TTL_MS));
    return json({ ok: true });
  }

  if (body.action === "revoke") {
    const id = str(body.id, 100);
    await run("DELETE FROM sessions WHERE id = ? AND admin_id = ?", [id, admin.id]);
    await audit(admin.email, "session_revoked", "One session signed out", info);
    return json({ ok: true });
  }

  if (body.action === "revoke-others") {
    await run("DELETE FROM sessions WHERE admin_id = ? AND id != ?", [admin.id, session.sessionId]);
    await audit(admin.email, "session_revoked", "All other sessions signed out", info);
    return json({ ok: true });
  }

  return fail("Bad request.");
}
