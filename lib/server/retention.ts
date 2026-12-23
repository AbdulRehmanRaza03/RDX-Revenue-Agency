import "server-only";
import { run } from "@/lib/server/db";

const DAY = 86_400_000;

/** How long each kind of record is kept. Matches the Privacy and Cookie Policies. */
export const RETENTION_DAYS = {
  analytics: 395, // about 13 months
  loginAttempts: 90,
  auditLog: 365,
} as const;

/**
 * Deletes records that are older than the published retention periods.
 * Called occasionally from the analytics endpoint, so no scheduled job is
 * needed. Failures are logged and never block the request.
 */
export async function purgeExpired(now = Date.now()) {
  try {
    await run("DELETE FROM pageviews WHERE created_at < ?", [now - RETENTION_DAYS.analytics * DAY]);
    await run("DELETE FROM events WHERE created_at < ?", [now - RETENTION_DAYS.analytics * DAY]);
    await run("DELETE FROM login_attempts WHERE created_at < ?", [now - RETENTION_DAYS.loginAttempts * DAY]);
    await run("DELETE FROM audit_log WHERE created_at < ?", [now - RETENTION_DAYS.auditLog * DAY]);
  } catch (err) {
    console.error("[retention] purge failed", err);
  }
}
