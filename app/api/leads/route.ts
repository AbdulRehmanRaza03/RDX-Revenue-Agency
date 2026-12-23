import { json, readJson, sameOrigin, str } from "@/lib/server/api";
import { audit } from "@/lib/server/auth";
import { databaseConfigured, run } from "@/lib/server/db";
import { readRequestInfo, visitorId } from "@/lib/server/request-info";

/**
 * Saves every website form submission to the database so it shows in the
 * admin dashboard. Email delivery still happens through Web3Forms; this is a
 * second, private copy.
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ ok: false }, 403);
  if (!databaseConfigured()) return json({ ok: false, stored: false }, 503);
  const body = await readJson<Record<string, unknown>>(req, 30_000);
  if (!body) return json({ ok: false }, 400);
  if (str(body.website)) return json({ ok: true }); // honeypot filled: a bot

  const info = readRequestInfo(req.headers);
  const extra = body.extra && typeof body.extra === "object" ? (body.extra as Record<string, unknown>) : {};
  const cleanExtra: Record<string, string> = {};
  for (const [k, v] of Object.entries(extra).slice(0, 30)) cleanExtra[k.slice(0, 60)] = str(v, 1000);

  const form = str(body.form, 60) || "contact";
  const email = str(body.email, 200);
  try {
    const res = await run(
      `INSERT INTO leads (created_at, form, full_name, email, company, role, offer, message, extra, source_page,
         session_id, visitor_id, country, city, delivered)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        Date.now(),
        form,
        str(body.full_name, 200) || null,
        email || null,
        str(body.company, 200) || null,
        str(body.role, 200) || null,
        str(body.offer, 200) || null,
        str(body.message, 5000) || null,
        JSON.stringify(cleanExtra),
        str(body.source_page, 500) || null,
        str(body.sid, 64) || null,
        visitorId(info),
        info.country,
        info.city,
        body.delivered === true ? 1 : body.delivered === false ? 0 : null,
      ]
    );
    await audit("website", "form_submitted", `${form}: ${email || "no email"}`, { ...info, ip: "" });
    return json({ ok: true, id: Number(res.lastInsertRowid) });
  } catch (err) {
    console.error("[leads] write failed", err);
    return json({ ok: false }, 500);
  }
}
