import { cookies } from "next/headers";
import { fail, json, readJson, sameOrigin, str } from "@/lib/server/api";
import { databaseConfigured } from "@/lib/server/db";
import {
  CHALLENGE_TTL_MS,
  PENDING_COOKIE,
  SESSION_COOKIE,
  SESSION_TTL_MS,
  audit,
  bumpChallenge,
  createChallenge,
  createSession,
  currentRequestInfo,
  deleteChallenge,
  lockoutMinutes,
  readChallenge,
  recordAttempt,
  sessionCookieOptions,
  type Admin,
} from "@/lib/server/auth";
import { queryOne, run } from "@/lib/server/db";
import { verifyPassword } from "@/lib/server/password";
import { verifyTotp } from "@/lib/server/totp";

// A real hash to compare against when the email is unknown, so response
// timing does not reveal which emails exist.
const DUMMY_HASH =
  "scrypt$16384$8$1$AAAAAAAAAAAAAAAAAAAAAA==$" + Buffer.alloc(64).toString("base64");

/** Two-step sign-in: email + password, then a 6-digit authenticator code. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Bad request.", 403);
  if (!databaseConfigured()) return fail("The admin database is not connected yet.", 503);
  const info = await currentRequestInfo();
  const body = await readJson<Record<string, unknown>>(req);
  if (!body) return fail("Bad request.");
  const jar = await cookies();

  if (body.step === "password") {
    const email = str(body.email, 200).toLowerCase();
    const password = typeof body.password === "string" ? body.password.slice(0, 200) : "";
    const wait = await lockoutMinutes(info.ip, email);
    if (wait) return fail(`Too many failed attempts. Try again in ${wait} minute${wait === 1 ? "" : "s"}.`, 429);

    const admin = await queryOne<Admin>("SELECT * FROM admins WHERE email = ?", [email]);
    const ok = await verifyPassword(password, admin?.password_hash ?? DUMMY_HASH);
    if (!admin || !ok) {
      await recordAttempt(info.ip, email || null, false, "password");
      await audit(email || "unknown", "login_failed", "Wrong email or password", info);
      return fail("Email or password is not correct.", 401);
    }
    const pending = await createChallenge("login", admin.id, null);
    jar.set(PENDING_COOKIE, pending, sessionCookieOptions(CHALLENGE_TTL_MS));
    return json({ ok: true, next: "code" });
  }

  if (body.step === "code") {
    const challenge = await readChallenge(jar.get(PENDING_COOKIE)?.value, "login");
    if (!challenge?.admin_id) return fail("Sign-in expired. Enter your password again.", 401);
    const admin = await queryOne<Admin>("SELECT * FROM admins WHERE id = ?", [challenge.admin_id]);
    if (!admin) return fail("Sign-in expired. Enter your password again.", 401);

    const wait = await lockoutMinutes(info.ip, admin.email);
    if (wait) return fail(`Too many failed attempts. Try again in ${wait} minute${wait === 1 ? "" : "s"}.`, 429);

    const step = verifyTotp(admin.totp_secret, str(body.code, 10));
    // Each code works once: reject a step that was already used.
    if (step === null || step <= Number(admin.last_totp_step)) {
      await bumpChallenge(challenge.id);
      await recordAttempt(info.ip, admin.email, false, "code");
      await audit(admin.email, "login_failed", "Wrong authenticator code", info);
      return fail("That code is not correct or was already used.", 401);
    }

    await run("UPDATE admins SET last_totp_step = ? WHERE id = ?", [step, admin.id]);
    await deleteChallenge(challenge.id);
    await recordAttempt(info.ip, admin.email, true, "code");
    await audit(admin.email, "login_success", null, info);
    const session = await createSession(admin.id, info);
    jar.set(PENDING_COOKIE, "", sessionCookieOptions(0));
    jar.set(SESSION_COOKIE, session, sessionCookieOptions(SESSION_TTL_MS));
    return json({ ok: true });
  }

  return fail("Bad request.");
}
