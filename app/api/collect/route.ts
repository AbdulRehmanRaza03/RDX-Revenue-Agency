import { readJson, str } from "@/lib/server/api";
import { databaseConfigured, run } from "@/lib/server/db";
import { purgeExpired } from "@/lib/server/retention";
import { parseUserAgent, readRequestInfo, visitorId } from "@/lib/server/request-info";

/**
 * Privacy-friendly page analytics. The browser sends a small beacon on each
 * page view and when the visitor leaves the page. No cookies are set and the
 * IP address is not stored — only a daily-rotating hashed visitor id.
 */
export async function POST(req: Request) {
  if (!databaseConfigured()) return new Response(null, { status: 204 });
  const body = await readJson<Record<string, unknown>>(req, 4000);
  if (!body) return new Response(null, { status: 204 });

  const info = readRequestInfo(req.headers);
  const ua = parseUserAgent(info.userAgent);
  if (ua.bot) return new Response(null, { status: 204 });

  const path = str(body.path, 300);
  const sessionId = str(body.sid, 64);
  if (!path.startsWith("/") || path.startsWith("/admin") || path.startsWith("/api") || !sessionId) {
    return new Response(null, { status: 204 });
  }

  const now = Date.now();
  const vid = visitorId(info);

  try {
    if (body.type === "leave") {
      const duration = Math.min(Math.max(Number(body.duration) || 0, 0), 60 * 60 * 1000);
      await run(
        `UPDATE pageviews SET duration_ms = ? WHERE id = (
           SELECT id FROM pageviews WHERE session_id = ? AND path = ? ORDER BY created_at DESC LIMIT 1
         )`,
        [duration, sessionId, path]
      );
    } else if (body.type === "event") {
      await run("INSERT INTO events (created_at, visitor_id, session_id, name, path, detail) VALUES (?, ?, ?, ?, ?, ?)", [
        now,
        vid,
        sessionId,
        str(body.name, 60),
        path,
        str(body.detail, 300) || null,
      ]);
    } else {
      const referrer = str(body.referrer, 500);
      let referrerHost: string | null = null;
      try {
        const host = referrer ? new URL(referrer).host : "";
        const self = req.headers.get("host") ?? "";
        referrerHost = host && host !== self ? host.replace(/^www\./, "") : null;
      } catch {
        referrerHost = null;
      }
      await run(
        `INSERT INTO pageviews (created_at, visitor_id, session_id, path, title, referrer, referrer_host,
           utm_source, utm_medium, utm_campaign, country, region, city, device, browser, os, screen, language)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          now,
          vid,
          sessionId,
          path,
          str(body.title, 200) || null,
          referrerHost ? referrer : null,
          referrerHost,
          str(body.utm_source, 100) || null,
          str(body.utm_medium, 100) || null,
          str(body.utm_campaign, 100) || null,
          info.country,
          info.region,
          info.city,
          ua.device,
          ua.browser,
          ua.os,
          str(body.screen, 20) || null,
          str(body.lang, 20) || null,
        ]
      );
    }
  } catch (err) {
    console.error("[analytics] write failed", err);
  }
  // Roughly once per 200 page views, delete records past their retention period.
  if (Math.random() < 0.005) await purgeExpired(now);
  return new Response(null, { status: 204 });
}
