import "server-only";
import { randomBytes } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

/**
 * Secrets that can come from environment variables or, on your own computer,
 * from files in ./data created automatically on first use:
 *
 * - ADMIN_SETUP_TOKEN  → data/ADMIN-SETUP-TOKEN.txt
 * - ANALYTICS_SALT     → data/analytics-salt.txt
 *
 * On a host without a writable disk (Vercel), set the environment variables.
 */
function fromFile(name: string, make: () => string): string | null {
  try {
    const dir = path.join(process.cwd(), "data");
    const file = path.join(dir, name);
    if (existsSync(file)) return readFileSync(file, "utf8").trim() || null;
    mkdirSync(dir, { recursive: true });
    const value = make();
    writeFileSync(file, value + "\n", { mode: 0o600 });
    return value;
  } catch {
    return null;
  }
}

export function setupToken(): string | null {
  const env = process.env.ADMIN_SETUP_TOKEN?.trim();
  if (env) return env;
  const token = fromFile("ADMIN-SETUP-TOKEN.txt", () => randomBytes(18).toString("base64url"));
  if (token) console.log("[admin] Setup token is in data/ADMIN-SETUP-TOKEN.txt");
  return token;
}

let cachedSalt: string | null = null;
export function analyticsSalt(): string {
  if (cachedSalt) return cachedSalt;
  cachedSalt = process.env.ANALYTICS_SALT?.trim() || fromFile("analytics-salt.txt", () => randomBytes(16).toString("hex")) || "rdx-analytics";
  return cachedSalt;
}
