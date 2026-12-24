import "server-only";
import { createClient, type Client, type InValue } from "@libsql/client";
import { mkdirSync } from "node:fs";
import path from "node:path";

/**
 * Database connection.
 *
 * - Locally: a SQLite file at ./data/rdx.db (created automatically).
 * - In production: connect a Turso database from Vercel → Storage (sets
 *   TURSO_DATABASE_URL and TURSO_AUTH_TOKEN), or set DATABASE_URL and
 *   DATABASE_AUTH_TOKEN to a libSQL URL. Serverless
 *   hosts such as Vercel do not keep local files, so a hosted URL is required
 *   there.
 */

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    totp_secret TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    password_changed_at INTEGER NOT NULL,
    last_totp_step INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    admin_id INTEGER NOT NULL,
    created_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL,
    last_seen_at INTEGER NOT NULL,
    ip TEXT,
    user_agent TEXT,
    country TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS login_challenges (
    id TEXT PRIMARY KEY,
    admin_id INTEGER,
    kind TEXT NOT NULL,
    payload TEXT,
    created_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS login_attempts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ip TEXT NOT NULL,
    email TEXT,
    success INTEGER NOT NULL,
    stage TEXT NOT NULL,
    created_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_login_attempts_ip ON login_attempts(ip, created_at)`,
  `CREATE TABLE IF NOT EXISTS pageviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at INTEGER NOT NULL,
    visitor_id TEXT NOT NULL,
    session_id TEXT NOT NULL,
    path TEXT NOT NULL,
    title TEXT,
    referrer TEXT,
    referrer_host TEXT,
    utm_source TEXT,
    utm_medium TEXT,
    utm_campaign TEXT,
    country TEXT,
    region TEXT,
    city TEXT,
    device TEXT,
    browser TEXT,
    os TEXT,
    screen TEXT,
    language TEXT,
    duration_ms INTEGER
  )`,
  `CREATE INDEX IF NOT EXISTS idx_pageviews_time ON pageviews(created_at)`,
  `CREATE INDEX IF NOT EXISTS idx_pageviews_session ON pageviews(session_id)`,
  `CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at INTEGER NOT NULL,
    visitor_id TEXT,
    session_id TEXT,
    name TEXT NOT NULL,
    path TEXT,
    detail TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_events_time ON events(created_at)`,
  `CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at INTEGER NOT NULL,
    form TEXT NOT NULL,
    full_name TEXT,
    email TEXT,
    company TEXT,
    role TEXT,
    offer TEXT,
    message TEXT,
    extra TEXT,
    source_page TEXT,
    session_id TEXT,
    visitor_id TEXT,
    country TEXT,
    city TEXT,
    delivered INTEGER,
    status TEXT NOT NULL DEFAULT 'new',
    notes TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_leads_time ON leads(created_at)`,
  `CREATE TABLE IF NOT EXISTS audit_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at INTEGER NOT NULL,
    actor TEXT NOT NULL,
    action TEXT NOT NULL,
    detail TEXT,
    ip TEXT,
    country TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_audit_time ON audit_log(created_at)`,
  `CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at INTEGER NOT NULL,
    source TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    full_name TEXT NOT NULL,
    role TEXT,
    company TEXT,
    country TEXT,
    rating INTEGER,
    quote TEXT NOT NULL,
    email TEXT,
    service TEXT,
    consent INTEGER NOT NULL DEFAULT 0,
    featured INTEGER NOT NULL DEFAULT 0,
    visitor_id TEXT,
    approved_at INTEGER
  )`,
  `CREATE INDEX IF NOT EXISTS idx_reviews_status ON reviews(status, created_at)`,
];

let clientPromise: Promise<Client> | null = null;

/** Hosted libSQL URL from Vercel's Turso integration or our own variable names. */
function hostedUrl(): { url: string; authToken?: string } | null {
  const candidates: [string | undefined, string | undefined][] = [
    [process.env.TURSO_DATABASE_URL, process.env.TURSO_AUTH_TOKEN],
    [process.env.DATABASE_URL, process.env.DATABASE_AUTH_TOKEN],
  ];
  for (const [url, authToken] of candidates) {
    if (url && /^(libsql|https?|wss?):\/\//.test(url)) return { url, authToken };
  }
  return null;
}

/** True when a database can be used here (always locally; on Vercel only with a hosted URL). */
export function databaseConfigured(): boolean {
  return Boolean(hostedUrl()) || !process.env.VERCEL;
}

function makeClient(): Client {
  const hosted = hostedUrl();
  if (hosted) return createClient(hosted);
  if (process.env.VERCEL) throw new Error("DATABASE_NOT_CONFIGURED");
  const dir = path.join(process.cwd(), "data");
  mkdirSync(dir, { recursive: true });
  return createClient({ url: `file:${path.join(dir, "rdx.db")}` });
}

async function init(): Promise<Client> {
  const client = makeClient();
  await client.batch(SCHEMA, "write");
  return client;
}

export function db(): Promise<Client> {
  if (!clientPromise) {
    clientPromise = init().catch((err) => {
      clientPromise = null;
      throw err;
    });
  }
  return clientPromise;
}

export async function query<T = Record<string, unknown>>(sql: string, args: InValue[] = []): Promise<T[]> {
  const c = await db();
  const res = await c.execute({ sql, args });
  return res.rows as unknown as T[];
}

export async function queryOne<T = Record<string, unknown>>(sql: string, args: InValue[] = []): Promise<T | null> {
  const rows = await query<T>(sql, args);
  return rows[0] ?? null;
}

export async function run(sql: string, args: InValue[] = []) {
  const c = await db();
  return c.execute({ sql, args });
}
