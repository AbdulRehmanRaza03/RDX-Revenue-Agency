import { audit, currentRequestInfo, getSession } from "@/lib/server/auth";
import { listLeads } from "@/lib/server/analytics";

function cell(v: unknown): string {
  let s = v === null || v === undefined ? "" : String(v);
  // Stop spreadsheet formula injection.
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

/** Download all form submissions as a CSV file. */
export async function GET() {
  const session = await getSession();
  if (!session) return new Response("Not signed in.", { status: 401 });
  const leads = await listLeads();
  const head = ["id", "date", "form", "name", "email", "company", "role", "offer", "message", "country", "city", "status", "notes", "source_page", "extra"];
  const lines = [head.join(",")];
  for (const l of leads) {
    lines.push(
      [l.id, new Date(l.created_at).toISOString(), l.form, l.full_name, l.email, l.company, l.role, l.offer, l.message, l.country, l.city, l.status, l.notes, l.source_page, l.extra]
        .map(cell)
        .join(",")
    );
  }
  await audit(session.admin.email, "leads_exported", `${leads.length} leads`, await currentRequestInfo());
  return new Response("\uFEFF" + lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="rdx-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
