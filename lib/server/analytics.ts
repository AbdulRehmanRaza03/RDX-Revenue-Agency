import "server-only";
import { query, queryOne } from "./db";

/** Days are grouped in the admin's time zone (default Pakistan, UTC+5). */
const TZ_OFFSET_SEC = Number(process.env.ANALYTICS_TZ_OFFSET_MINUTES ?? 300) * 60;
const DAY_SQL = `date(created_at / 1000 + ${TZ_OFFSET_SEC}, 'unixepoch')`;

export const RANGES = [
  { key: "1", label: "Today" },
  { key: "7", label: "7 days" },
  { key: "30", label: "30 days" },
  { key: "90", label: "90 days" },
] as const;

export function rangeStart(days: number): number {
  const now = Date.now();
  if (days <= 1) {
    // Start of today in the admin's time zone.
    const local = now + TZ_OFFSET_SEC * 1000;
    return local - (local % 86_400_000) - TZ_OFFSET_SEC * 1000;
  }
  return now - days * 86_400_000;
}

export function parseRange(v: string | string[] | undefined): number {
  const n = Number(Array.isArray(v) ? v[0] : v);
  return [1, 7, 30, 90].includes(n) ? n : 7;
}

export async function overview(days: number) {
  const since = rangeStart(days);
  const pv = await queryOne<{ pageviews: number; visitors: number; sessions: number; avg_ms: number | null }>(
    `SELECT COUNT(*) AS pageviews, COUNT(DISTINCT visitor_id) AS visitors, COUNT(DISTINCT session_id) AS sessions,
            AVG(duration_ms) AS avg_ms
     FROM pageviews WHERE created_at >= ?`,
    [since]
  );
  const bounce = await queryOne<{ single: number; total: number }>(
    `SELECT SUM(CASE WHEN n = 1 THEN 1 ELSE 0 END) AS single, COUNT(*) AS total
     FROM (SELECT session_id, COUNT(*) AS n FROM pageviews WHERE created_at >= ? GROUP BY session_id)`,
    [since]
  );
  const leads = await queryOne<{ n: number }>("SELECT COUNT(*) AS n FROM leads WHERE created_at >= ?", [since]);
  const live = await queryOne<{ n: number }>(
    "SELECT COUNT(DISTINCT session_id) AS n FROM pageviews WHERE created_at >= ?",
    [Date.now() - 5 * 60_000]
  );
  const sessions = Number(pv?.sessions ?? 0);
  const leadCount = Number(leads?.n ?? 0);
  return {
    pageviews: Number(pv?.pageviews ?? 0),
    visitors: Number(pv?.visitors ?? 0),
    sessions,
    avgSeconds: pv?.avg_ms ? Math.round(Number(pv.avg_ms) / 1000) : 0,
    bounceRate: Number(bounce?.total) ? Math.round((Number(bounce?.single) / Number(bounce?.total)) * 100) : 0,
    leads: leadCount,
    conversion: sessions ? Math.round((leadCount / sessions) * 1000) / 10 : 0,
    live: Number(live?.n ?? 0),
  };
}

export async function dailySeries(days: number) {
  const span = Math.max(days, 7);
  const since = rangeStart(span);
  const pv = await query<{ day: string; visitors: number; pageviews: number }>(
    `SELECT ${DAY_SQL} AS day, COUNT(DISTINCT visitor_id) AS visitors, COUNT(*) AS pageviews
     FROM pageviews WHERE created_at >= ? GROUP BY day`,
    [since]
  );
  const ld = await query<{ day: string; leads: number }>(
    `SELECT ${DAY_SQL} AS day, COUNT(*) AS leads FROM leads WHERE created_at >= ? GROUP BY day`,
    [since]
  );
  const out: { day: string; visitors: number; pageviews: number; leads: number }[] = [];
  for (let i = span - 1; i >= 0; i--) {
    const d = new Date(Date.now() + TZ_OFFSET_SEC * 1000 - i * 86_400_000).toISOString().slice(0, 10);
    const p = pv.find((r) => r.day === d);
    const l = ld.find((r) => r.day === d);
    out.push({ day: d, visitors: Number(p?.visitors ?? 0), pageviews: Number(p?.pageviews ?? 0), leads: Number(l?.leads ?? 0) });
  }
  return out;
}

type Breakdown = { label: string | null; visitors: number; views: number };

async function breakdown(column: string, days: number, limit = 10): Promise<Breakdown[]> {
  const rows = await query<Breakdown>(
    `SELECT ${column} AS label, COUNT(DISTINCT visitor_id) AS visitors, COUNT(*) AS views
     FROM pageviews WHERE created_at >= ? GROUP BY ${column} ORDER BY visitors DESC, views DESC LIMIT ?`,
    [rangeStart(days), limit]
  );
  return rows.map((r) => ({ label: r.label, visitors: Number(r.visitors), views: Number(r.views) }));
}

export const topPages = (d: number) => breakdown("path", d, 12);
export const topCountries = (d: number) => breakdown("country", d, 12);
export const topCities = (d: number) => breakdown("city", d, 10);
export const topReferrers = (d: number) => breakdown("COALESCE(referrer_host, 'Direct / none')", d, 10);
export const topSources = (d: number) => breakdown("COALESCE(utm_source, 'none')", d, 8);
export const devices = (d: number) => breakdown("device", d, 5);
export const browsers = (d: number) => breakdown("browser", d, 8);
export const systems = (d: number) => breakdown("os", d, 8);

export async function topEvents(days: number) {
  const rows = await query<{ name: string; n: number }>(
    "SELECT name, COUNT(*) AS n FROM events WHERE created_at >= ? GROUP BY name ORDER BY n DESC",
    [rangeStart(days)]
  );
  return rows.map((r) => ({ name: r.name, n: Number(r.n) }));
}

export interface SessionRow {
  session_id: string;
  visitor_id: string;
  started: number;
  ended: number;
  pages: number;
  duration_ms: number | null;
  country: string | null;
  region: string | null;
  city: string | null;
  device: string | null;
  browser: string | null;
  os: string | null;
  referrer_host: string | null;
  utm_source: string | null;
  journey: string;
  lead_id: number | null;
}

export async function recentSessions(days: number, limit = 100, country?: string | null): Promise<SessionRow[]> {
  const args: (number | string)[] = [rangeStart(days)];
  let where = "p.created_at >= ?";
  if (country) {
    where += " AND p.country = ?";
    args.push(country);
  }
  args.push(limit);
  const rows = await query<SessionRow>(
    `SELECT p.session_id, MAX(p.visitor_id) AS visitor_id, MIN(p.created_at) AS started, MAX(p.created_at) AS ended,
            COUNT(*) AS pages, SUM(p.duration_ms) AS duration_ms,
            MAX(p.country) AS country, MAX(p.region) AS region, MAX(p.city) AS city, MAX(p.device) AS device,
            MAX(p.browser) AS browser, MAX(p.os) AS os, MAX(p.referrer_host) AS referrer_host,
            MAX(p.utm_source) AS utm_source,
            GROUP_CONCAT(p.path, ' → ') AS journey,
            (SELECT l.id FROM leads l WHERE l.session_id = p.session_id LIMIT 1) AS lead_id
     FROM (SELECT * FROM pageviews ORDER BY created_at) p
     WHERE ${where}
     GROUP BY p.session_id ORDER BY ended DESC LIMIT ?`,
    args
  );
  return rows.map((r) => ({
    ...r,
    started: Number(r.started),
    ended: Number(r.ended),
    pages: Number(r.pages),
    duration_ms: r.duration_ms === null ? null : Number(r.duration_ms),
    lead_id: r.lead_id === null ? null : Number(r.lead_id),
  }));
}

export interface LeadRow {
  id: number;
  created_at: number;
  form: string;
  full_name: string | null;
  email: string | null;
  company: string | null;
  role: string | null;
  offer: string | null;
  message: string | null;
  extra: string | null;
  source_page: string | null;
  session_id: string | null;
  country: string | null;
  city: string | null;
  delivered: number | null;
  status: string;
  notes: string | null;
}

export async function listLeads(opts: { status?: string | null; form?: string | null; q?: string | null } = {}) {
  const where: string[] = [];
  const args: string[] = [];
  if (opts.status) {
    where.push("status = ?");
    args.push(opts.status);
  }
  if (opts.form) {
    where.push("form = ?");
    args.push(opts.form);
  }
  if (opts.q) {
    where.push("(full_name LIKE ? OR email LIKE ? OR company LIKE ? OR message LIKE ?)");
    const like = `%${opts.q}%`;
    args.push(like, like, like, like);
  }
  const rows = await query<LeadRow>(
    `SELECT * FROM leads ${where.length ? `WHERE ${where.join(" AND ")}` : ""} ORDER BY created_at DESC LIMIT 500`,
    args
  );
  return rows.map((r) => ({ ...r, id: Number(r.id), created_at: Number(r.created_at) }));
}

export async function leadCounts() {
  const rows = await query<{ status: string; n: number }>("SELECT status, COUNT(*) AS n FROM leads GROUP BY status");
  const map: Record<string, number> = {};
  for (const r of rows) map[r.status] = Number(r.n);
  return map;
}

export async function sessionJourney(sessionId: string) {
  const rows = await query<{ path: string; created_at: number; duration_ms: number | null; title: string | null }>(
    "SELECT path, created_at, duration_ms, title FROM pageviews WHERE session_id = ? ORDER BY created_at",
    [sessionId]
  );
  return rows.map((r) => ({ ...r, created_at: Number(r.created_at), duration_ms: r.duration_ms === null ? null : Number(r.duration_ms) }));
}

export async function auditLog(limit = 200, kind?: string | null) {
  const args: (string | number)[] = [];
  let where = "";
  if (kind === "security") where = "WHERE action LIKE 'login%' OR action LIKE 'setup%' OR action IN ('logout','password_changed','session_revoked','admin_created')";
  if (kind === "leads") where = "WHERE action LIKE 'form%' OR action LIKE 'lead%'";
  args.push(limit);
  const rows = await query<{
    id: number;
    created_at: number;
    actor: string;
    action: string;
    detail: string | null;
    ip: string | null;
    country: string | null;
  }>(`SELECT * FROM audit_log ${where} ORDER BY created_at DESC LIMIT ?`, args);
  return rows.map((r) => ({ ...r, created_at: Number(r.created_at) }));
}
