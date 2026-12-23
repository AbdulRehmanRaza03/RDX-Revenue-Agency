import { createHash } from "node:crypto";
import { analyticsSalt } from "./local-secrets";

/** Visitor details that can be read from a request's headers. */
export interface RequestInfo {
  ip: string;
  country: string | null;
  region: string | null;
  city: string | null;
  userAgent: string;
}

function decode(v: string | null): string | null {
  if (!v) return null;
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
}

/**
 * Location comes from the host's geo headers (Vercel or Cloudflare). When the
 * site runs on localhost there are no such headers, so location is "Local".
 */
export function readRequestInfo(headers: Headers): RequestInfo {
  const fwd = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = fwd || headers.get("x-real-ip") || headers.get("cf-connecting-ip") || "unknown";
  const country = headers.get("x-vercel-ip-country") || headers.get("cf-ipcountry") || null;
  const region = decode(headers.get("x-vercel-ip-country-region"));
  const city = decode(headers.get("x-vercel-ip-city") || headers.get("cf-ipcity"));
  const isLocal = ip === "unknown" || ip === "::1" || ip.startsWith("127.") || ip.startsWith("::ffff:127.");
  return {
    ip,
    country: country && country !== "XX" ? country : isLocal ? "LOCAL" : null,
    region,
    city,
    userAgent: headers.get("user-agent") ?? "",
  };
}

/**
 * A privacy-friendly visitor id: a hash of IP + browser + a daily salt.
 * No cookie is set and the raw IP address is never stored.
 */
export function visitorId(info: RequestInfo, now = new Date()): string {
  const day = now.toISOString().slice(0, 10);
  const salt = analyticsSalt();
  return createHash("sha256").update(`${salt}|${day}|${info.ip}|${info.userAgent}`).digest("hex").slice(0, 20);
}

export interface ParsedAgent {
  browser: string;
  os: string;
  device: "Desktop" | "Mobile" | "Tablet";
  bot: boolean;
}

const BOT_RE = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|headless|lighthouse|pingdom|uptime|monitor|curl|wget|python-requests|axios|node-fetch|go-http/i;

export function parseUserAgent(ua: string): ParsedAgent {
  const bot = !ua || BOT_RE.test(ua);
  let browser = "Other";
  if (/Edg\//.test(ua)) browser = "Edge";
  else if (/OPR\/|Opera/.test(ua)) browser = "Opera";
  else if (/SamsungBrowser/.test(ua)) browser = "Samsung Internet";
  else if (/Chrome\//.test(ua) && !/Chromium/.test(ua)) browser = "Chrome";
  else if (/Firefox\//.test(ua)) browser = "Firefox";
  else if (/Safari\//.test(ua) && /Version\//.test(ua)) browser = "Safari";

  let os = "Other";
  if (/Windows NT/.test(ua)) os = "Windows";
  else if (/iPhone|iPad|iPod/.test(ua)) os = "iOS";
  else if (/Mac OS X/.test(ua)) os = "macOS";
  else if (/Android/.test(ua)) os = "Android";
  else if (/CrOS/.test(ua)) os = "ChromeOS";
  else if (/Linux/.test(ua)) os = "Linux";

  let device: ParsedAgent["device"] = "Desktop";
  if (/iPad|Tablet/.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua))) device = "Tablet";
  else if (/Mobi|iPhone|Android/.test(ua)) device = "Mobile";

  return { browser, os, device, bot };
}

export function countryName(code: string | null | undefined): string {
  if (!code) return "Unknown";
  if (code === "LOCAL") return "Local (this computer)";
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}

export function countryFlag(code: string | null | undefined): string {
  if (!code || code.length !== 2) return "🌐";
  return String.fromCodePoint(...[...code.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
}
