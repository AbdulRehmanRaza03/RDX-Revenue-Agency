import "server-only";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { databaseConfigured, query, queryOne, run } from "./db";
import { readRequestInfo, type RequestInfo } from "./request-info";

export const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
export const CHALLENGE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const LOCK_WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILS_PER_IP = 5;
const MAX_FAILS_PER_EMAIL = 10;

// Secure cookies in production. ADMIN_COOKIE_SECURE=false only for testing a
// production build over plain http on this computer.
const secure = process.env.ADMIN_COOKIE_SECURE ? process.env.ADMIN_COOKIE_SECURE === "true" : process.env.NODE_ENV === "production";
export const SESSION_COOKIE = secure ? "__Host-rdx_admin" : "rdx_admin";
export const PENDING_COOKIE = secure ? "__Host-rdx_pending" : "rdx_pending";

export interface Admin {
  id: number;
  email: string;
  password_hash: string;
  totp_secret: string;
  password_changed_at: number;
  last_totp_step: number;
}

export function newToken(): string {
  return randomBytes(32).toString("base64url");
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function safeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export async function adminCount(): Promise<number> {
  const row = await queryOne<{ n: number }>("SELECT COUNT(*) AS n FROM admins");
  return Number(row?.n ?? 0);
}

export async function audit(actor: string, action: string, detail: string | null, info?: RequestInfo | null) {
  await run("INSERT INTO audit_log (created_at, actor, action, detail, ip, country) VALUES (?, ?, ?, ?, ?, ?)", [
    Date.now(),
    actor,
    action,
    detail,
    info?.ip ?? null,
    info?.country ?? null,
  ]);
}

/* ---------- Brute-force protection ---------- */

export async function recordAttempt(ip: string, email: string | null, success: boolean, stage: string) {
  await run("INSERT INTO login_attempts (ip, email, success, stage, created_at) VALUES (?, ?, ?, ?, ?)", [
    ip,
    email,
    success ? 1 : 0,
    stage,
    Date.now(),
  ]);
}

/** Returns minutes left on a lockout, or 0 when sign-in is allowed. */
export async function lockoutMinutes(ip: string, email: string | null): Promise<number> {
  const since = Date.now() - LOCK_WINDOW_MS;
  const byIp = await queryOne<{ n: number; last: number }>(
    "SELECT COUNT(*) AS n, MAX(created_at) AS last FROM login_attempts WHERE ip = ? AND success = 0 AND created_at > ?",
    [ip, since]
  );
  const byEmail = email
    ? await queryOne<{ n: number; last: number }>(
        "SELECT COUNT(*) AS n, MAX(created_at) AS last FROM login_attempts WHERE email = ? AND success = 0 AND created_at > ?",
        [email, since]
      )
    : null;
  const locked =
    Number(byIp?.n ?? 0) >= MAX_FAILS_PER_IP || Number(byEmail?.n ?? 0) >= MAX_FAILS_PER_EMAIL;
  if (!locked) return 0;
  const last = Math.max(Number(byIp?.last ?? 0), Number(byEmail?.last ?? 0));
  return Math.max(1, Math.ceil((last + LOCK_WINDOW_MS - Date.now()) / 60000));
}

/* ---------- Two-step challenges (password done, code pending) ---------- */

export async function createChallenge(kind: "login" | "setup", adminId: number | null, payload: object | null) {
  const token = newToken();
  const now = Date.now();
  await run("DELETE FROM login_challenges WHERE expires_at < ?", [now]);
  await run(
    "INSERT INTO login_challenges (id, admin_id, kind, payload, created_at, expires_at) VALUES (?, ?, ?, ?, ?, ?)",
    [hashToken(token), adminId, kind, payload ? JSON.stringify(payload) : null, now, now + CHALLENGE_TTL_MS]
  );
  return token;
}

export interface Challenge {
  id: string;
  admin_id: number | null;
  kind: string;
  payload: string | null;
  expires_at: number;
  attempts: number;
}

export async function readChallenge(token: string | undefined, kind: string): Promise<Challenge | null> {
  if (!token) return null;
  const c = await queryOne<Challenge>("SELECT * FROM login_challenges WHERE id = ? AND kind = ?", [hashToken(token), kind]);
  if (!c || Number(c.expires_at) < Date.now() || Number(c.attempts) >= 5) return null;
  return c;
}

export async function bumpChallenge(id: string) {
  await run("UPDATE login_challenges SET attempts = attempts + 1 WHERE id = ?", [id]);
}

export async function deleteChallenge(id: string) {
  await run("DELETE FROM login_challenges WHERE id = ?", [id]);
}

/* ---------- Sessions ---------- */

export async function createSession(adminId: number, info: RequestInfo): Promise<string> {
  const token = newToken();
  const now = Date.now();
  await run("DELETE FROM sessions WHERE expires_at < ?", [now]);
  await run(
    "INSERT INTO sessions (id, admin_id, created_at, expires_at, last_seen_at, ip, user_agent, country) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    [hashToken(token), adminId, now, now + SESSION_TTL_MS, now, info.ip, info.userAgent.slice(0, 300), info.country]
  );
  return token;
}

export function sessionCookieOptions(maxAgeMs: number) {
  return {
    httpOnly: true,
    secure,
    sameSite: "strict" as const,
    path: "/",
    maxAge: Math.floor(maxAgeMs / 1000),
  };
}

export interface SessionInfo {
  admin: Admin;
  sessionId: string;
}

/** The signed-in admin for this request, or null. */
export async function getSession(): Promise<SessionInfo | null> {
  await connection();
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token || !databaseConfigured()) return null;
  const id = hashToken(token);
  const s = await queryOne<{ admin_id: number; expires_at: number; created_at: number }>(
    "SELECT admin_id, expires_at, created_at FROM sessions WHERE id = ?",
    [id]
  );
  if (!s || Number(s.expires_at) < Date.now()) return null;
  const admin = await queryOne<Admin>("SELECT * FROM admins WHERE id = ?", [s.admin_id]);
  if (!admin) return null;
  // A password change signs out every older session.
  if (Number(s.created_at) < Number(admin.password_changed_at)) return null;
  await run("UPDATE sessions SET last_seen_at = ? WHERE id = ?", [Date.now(), id]);
  return { admin, sessionId: id };
}

export async function currentRequestInfo(): Promise<RequestInfo> {
  return readRequestInfo(await headers());
}

export async function listSessions(adminId: number) {
  return query<{
    id: string;
    created_at: number;
    last_seen_at: number;
    expires_at: number;
    ip: string | null;
    user_agent: string | null;
    country: string | null;
  }>("SELECT * FROM sessions WHERE admin_id = ? AND expires_at > ? ORDER BY last_seen_at DESC", [adminId, Date.now()]);
}

/** Use at the top of every admin page: redirects to sign-in when signed out. */
export async function requireAdmin(): Promise<SessionInfo> {
  const s = await getSession();
  if (!s) redirect("/admin/login");
  return s;
}
