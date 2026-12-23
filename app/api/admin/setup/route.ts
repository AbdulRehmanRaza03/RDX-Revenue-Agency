import QRCode from "qrcode";
import { cookies } from "next/headers";
import { fail, json, readJson, sameOrigin, str } from "@/lib/server/api";
import { databaseConfigured } from "@/lib/server/db";
import {
  CHALLENGE_TTL_MS,
  PENDING_COOKIE,
  SESSION_COOKIE,
  SESSION_TTL_MS,
  adminCount,
  audit,
  bumpChallenge,
  createChallenge,
  createSession,
  currentRequestInfo,
  deleteChallenge,
  lockoutMinutes,
  readChallenge,
  recordAttempt,
  safeEqual,
  sessionCookieOptions,
} from "@/lib/server/auth";
import { run } from "@/lib/server/db";
import { setupToken as setupTokenValue } from "@/lib/server/local-secrets";
import { hashPassword, passwordProblem } from "@/lib/server/password";
import { currentStep, generateSecret, otpauthUrl, verifyTotp } from "@/lib/server/totp";

/**
 * First-time admin setup. Works only while no admin exists (or when
 * ADMIN_ALLOW_RESET=true) and only with the setup token (data/ADMIN-SETUP-TOKEN.txt
 * on this computer, or the ADMIN_SETUP_TOKEN environment variable).
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Bad request.", 403);
  if (!databaseConfigured()) return fail("The admin database is not connected yet.", 503);
  const info = await currentRequestInfo();
  const setupToken = setupTokenValue() ?? "";
  const allowReset = process.env.ADMIN_ALLOW_RESET === "true";

  if (!setupToken) return fail("Setup is disabled: no setup token is available.", 403);
  if ((await adminCount()) > 0 && !allowReset) return fail("An admin account already exists.", 403);
  if (await lockoutMinutes(info.ip, null)) return fail("Too many attempts. Try again later.", 429);

  const body = await readJson<Record<string, unknown>>(req);
  if (!body) return fail("Bad request.");
  const jar = await cookies();

  if (body.step === "start") {
    const token = str(body.token, 200);
    const email = str(body.email, 200).toLowerCase();
    const password = typeof body.password === "string" ? body.password.slice(0, 200) : "";

    if (!safeEqual(token, setupToken)) {
      await recordAttempt(info.ip, email || null, false, "setup-token");
      await audit("system", "setup_token_rejected", email || null, info);
      return fail("The setup token is not correct.", 401);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Enter a valid email address.");
    const problem = passwordProblem(password);
    if (problem) return fail(problem);

    const secret = generateSecret();
    const pending = await createChallenge("setup", null, {
      email,
      passwordHash: await hashPassword(password),
      secret,
    });
    jar.set(PENDING_COOKIE, pending, sessionCookieOptions(CHALLENGE_TTL_MS));
    const url = otpauthUrl(secret, email);
    const qr = await QRCode.toDataURL(url, { margin: 1, width: 240 });
    return json({ ok: true, qr, secret });
  }

  if (body.step === "verify") {
    const challenge = await readChallenge(jar.get(PENDING_COOKIE)?.value, "setup");
    if (!challenge?.payload) return fail("Setup expired. Start again.", 401);
    const { email, passwordHash, secret } = JSON.parse(challenge.payload) as {
      email: string;
      passwordHash: string;
      secret: string;
    };
    const step = verifyTotp(secret, str(body.code, 10));
    if (step === null) {
      await bumpChallenge(challenge.id);
      await recordAttempt(info.ip, email, false, "setup-code");
      return fail("That code is not correct. Check the time on your phone and try again.", 401);
    }

    const now = Date.now();
    await run("DELETE FROM admins");
    await run("DELETE FROM sessions");
    const res = await run(
      "INSERT INTO admins (email, password_hash, totp_secret, created_at, password_changed_at, last_totp_step) VALUES (?, ?, ?, ?, ?, ?)",
      [email, passwordHash, secret, now, now - 1, step ?? currentStep()]
    );
    await deleteChallenge(challenge.id);
    await recordAttempt(info.ip, email, true, "setup");
    await audit(email, "admin_created", "Admin account set up with authenticator app", info);

    const session = await createSession(Number(res.lastInsertRowid), info);
    jar.set(PENDING_COOKIE, "", sessionCookieOptions(0));
    jar.set(SESSION_COOKIE, session, sessionCookieOptions(SESSION_TTL_MS));
    return json({ ok: true });
  }

  return fail("Bad request.");
}
