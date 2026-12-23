import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Card, Country, Loading, PageTitle, formatTime } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/server/auth";
import { auditLog } from "@/lib/server/analytics";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Activity log" };

const LABELS: Record<string, { text: string; cls: string }> = {
  login_success: { text: "Signed in", cls: "bg-emerald-100 text-emerald-700" },
  login_failed: { text: "Failed sign-in", cls: "bg-red-100 text-red-700" },
  logout: { text: "Signed out", cls: "bg-slate-100 text-slate-700" },
  admin_created: { text: "Admin created", cls: "bg-blue-100 text-blue-700" },
  setup_token_rejected: { text: "Wrong setup token", cls: "bg-red-100 text-red-700" },
  password_changed: { text: "Password changed", cls: "bg-amber-100 text-amber-800" },
  session_revoked: { text: "Session signed out", cls: "bg-amber-100 text-amber-800" },
  form_submitted: { text: "Form submitted", cls: "bg-emerald-100 text-emerald-700" },
  lead_status: { text: "Lead status", cls: "bg-violet-100 text-violet-700" },
  lead_notes: { text: "Lead notes", cls: "bg-violet-100 text-violet-700" },
  lead_deleted: { text: "Lead deleted", cls: "bg-red-100 text-red-700" },
  leads_exported: { text: "Leads exported", cls: "bg-blue-100 text-blue-700" },
};

async function Body({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const sp = await searchParams;
  const kind = sp.kind === "security" || sp.kind === "leads" ? sp.kind : null;
  const rows = await auditLog(300, kind);
  const tabs = [
    { id: null, label: "Everything" },
    { id: "security", label: "Sign-ins & security" },
    { id: "leads", label: "Forms & leads" },
  ];

  return (
    <>
      <PageTitle title="Activity log" lead="Every sign-in, failed attempt, form submission and change, newest first." />
      <div className="mb-4 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Link key={t.label} href={t.id ? `/admin/activity?kind=${t.id}` : "/admin/activity"} className={cn("rounded-full px-3.5 py-1.5 text-[14px] font-semibold", kind === t.id ? "bg-ink text-white" : "bg-white text-foreground/65")}>
            {t.label}
          </Link>
        ))}
      </div>
      <Card>
        {rows.length === 0 ? (
          <p className="py-10 text-center text-[14px] text-foreground/45">No activity yet.</p>
        ) : (
          <div className="-mx-6 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-[14px]">
              <thead className="border-b border-border-light text-[12px] font-semibold uppercase text-foreground/50">
                <tr>
                  <th className="px-6 py-3">When</th>
                  <th className="px-3 py-3">What</th>
                  <th className="px-3 py-3">Who</th>
                  <th className="px-3 py-3">Details</th>
                  <th className="px-6 py-3">From</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light">
                {rows.map((r) => {
                  const l = LABELS[r.action] ?? { text: r.action, cls: "bg-slate-100 text-slate-700" };
                  return (
                    <tr key={r.id}>
                      <td className="whitespace-nowrap px-6 py-3 text-foreground/65">{formatTime(r.created_at)}</td>
                      <td className="px-3 py-3"><span className={cn("rounded-full px-2.5 py-1 text-[12px] font-bold", l.cls)}>{l.text}</span></td>
                      <td className="px-3 py-3">{r.actor}</td>
                      <td className="px-3 py-3 text-foreground/65">{r.detail ?? "—"}</td>
                      <td className="px-6 py-3 text-foreground/65">
                        <Country code={r.country} />
                        {r.ip && <span className="block text-[12px] text-foreground/40">{r.ip}</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}

export default function ActivityPage(props: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <Suspense fallback={<Loading />}>
      <Body {...props} />
    </Suspense>
  );
}
