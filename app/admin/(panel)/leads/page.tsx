import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Download } from "lucide-react";
import { Loading, PageTitle, formatTime } from "@/components/admin/ui";
import { LeadCard, type LeadView } from "@/components/admin/LeadCard";
import { LEAD_STATUSES } from "@/lib/lead-statuses";
import { requireAdmin } from "@/lib/server/auth";
import { leadCounts, listLeads, sessionJourney } from "@/lib/server/analytics";
import { countryName } from "@/lib/server/request-info";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Form submissions" };

const FORMS = [
  { id: "", label: "All forms" },
  { id: "contact", label: "Contact" },
  { id: "diagnostic", label: "Diagnostic" },
  { id: "opt-out", label: "Opt-out" },
];

async function Body({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const sp = await searchParams;
  const status = typeof sp.status === "string" && LEAD_STATUSES.some((s) => s.id === sp.status) ? sp.status : null;
  const form = typeof sp.form === "string" && FORMS.some((f) => f.id === sp.form) ? sp.form || null : null;
  const q = typeof sp.q === "string" ? sp.q.slice(0, 100) : null;
  const [leads, counts] = await Promise.all([listLeads({ status, form, q }), leadCounts()]);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  const views: LeadView[] = await Promise.all(
    leads.map(async (l) => {
      let extra: Record<string, string> = {};
      try {
        extra = l.extra ? JSON.parse(l.extra) : {};
      } catch {
        extra = {};
      }
      const journey = l.session_id ? await sessionJourney(l.session_id) : [];
      return {
        id: l.id,
        when: formatTime(l.created_at),
        form: l.form,
        full_name: l.full_name,
        email: l.email,
        company: l.company,
        role: l.role,
        offer: l.offer,
        message: l.message,
        extra,
        source_page: l.source_page,
        location: [l.city, countryName(l.country)].filter(Boolean).join(", "),
        delivered: l.delivered === null ? null : Number(l.delivered),
        status: l.status,
        notes: l.notes,
        journey: journey
          .filter((j) => j.created_at <= l.created_at + 60_000)
          .map((j) => ({ path: j.path, time: formatTime(j.created_at).split(", ").pop() ?? "" })),
      };
    })
  );

  const link = (patch: Record<string, string | null>) => {
    const p = new URLSearchParams();
    const merged = { status, form, q, ...patch };
    for (const [k, v] of Object.entries(merged)) if (v) p.set(k, v);
    const s = p.toString();
    return `/admin/leads${s ? `?${s}` : ""}`;
  };

  return (
    <>
      <PageTitle title="Form submissions" lead="Everyone who filled a form on your website, saved even if the email failed.">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- file download, not a page */}
        <a href="/api/admin/leads/export" className="inline-flex h-10 items-center gap-2 rounded-xl bg-ink px-4 text-[14px] font-semibold text-white hover:bg-accent">
          <Download className="h-4 w-4" aria-hidden="true" /> Download CSV
        </a>
      </PageTitle>

      <div className="mb-4 flex flex-wrap gap-2">
        <Link href={link({ status: null })} className={cn("rounded-full px-3.5 py-1.5 text-[14px] font-semibold", !status ? "bg-ink text-white" : "bg-white text-foreground/65")}>
          All <span className="opacity-60">{total}</span>
        </Link>
        {LEAD_STATUSES.map((s) => (
          <Link key={s.id} href={link({ status: s.id })} className={cn("rounded-full px-3.5 py-1.5 text-[14px] font-semibold", status === s.id ? "bg-ink text-white" : "bg-white text-foreground/65")}>
            {s.label} <span className="opacity-60">{counts[s.id] ?? 0}</span>
          </Link>
        ))}
      </div>

      <form className="mb-6 flex flex-wrap gap-3" action="/admin/leads">
        {status && <input type="hidden" name="status" value={status} />}
        <select name="form" defaultValue={form ?? ""} className="h-11 rounded-xl border border-border-light bg-white px-3 text-[14px]">
          {FORMS.map((f) => (
            <option key={f.id} value={f.id}>{f.label}</option>
          ))}
        </select>
        <input name="q" defaultValue={q ?? ""} placeholder="Search name, email, company, message" className="h-11 min-w-[240px] flex-1 rounded-xl border border-border-light bg-white px-4 text-[14px]" />
        <button className="h-11 rounded-xl bg-accent px-5 text-[14px] font-semibold text-white">Search</button>
      </form>

      {views.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border-light bg-white py-16 text-center text-foreground/50">
          No submissions here yet. When someone fills a form on the website it appears here instantly.
        </div>
      ) : (
        <ul className="space-y-3">
          {views.map((v) => (
            <LeadCard key={v.id} lead={v} />
          ))}
        </ul>
      )}
    </>
  );
}

export default function LeadsPage(props: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <Suspense fallback={<Loading />}>
      <Body {...props} />
    </Suspense>
  );
}
