"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { LEAD_STATUSES } from "@/lib/lead-statuses";


export interface LeadView {
  id: number;
  when: string;
  form: string;
  full_name: string | null;
  email: string | null;
  company: string | null;
  role: string | null;
  offer: string | null;
  message: string | null;
  extra: Record<string, string>;
  source_page: string | null;
  location: string;
  delivered: number | null;
  status: string;
  notes: string | null;
  journey: { path: string; time: string }[];
}

export function LeadCard({ lead }: { lead: LeadView }) {
  const router = useRouter();
  const [open, setOpen] = useState(lead.status === "new");
  const [status, setStatus] = useState(lead.status);
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [saved, setSaved] = useState("");

  async function patch(body: object) {
    const res = await fetch(`/api/admin/leads/${lead.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    setSaved(res.ok ? "Saved" : "Could not save");
    setTimeout(() => setSaved(""), 2000);
    router.refresh();
  }

  async function remove() {
    if (!confirm(`Delete the submission from ${lead.full_name ?? lead.email}? This cannot be undone.`)) return;
    await fetch(`/api/admin/leads/${lead.id}`, { method: "DELETE" });
    router.refresh();
  }

  const st = LEAD_STATUSES.find((s) => s.id === status) ?? LEAD_STATUSES[0];
  const extras = Object.entries(lead.extra).filter(([, v]) => v);

  return (
    <li id={`lead-${lead.id}`} className="rounded-2xl border border-border-light bg-white">
      <button onClick={() => setOpen(!open)} className="flex w-full flex-wrap items-center gap-3 px-5 py-4 text-left">
        <span className={cn("rounded-full px-2.5 py-1 text-[12px] font-bold", st.cls)}>{st.label}</span>
        <span className="min-w-0 flex-1">
          <span className="font-semibold">{lead.full_name ?? "No name"}</span>
          <span className="text-foreground/55"> · {lead.company ?? "—"}</span>
          <span className="block truncate text-[13px] text-foreground/50">{lead.email}</span>
        </span>
        <span className="text-right text-[13px] text-foreground/50">
          <span className="block font-medium capitalize text-foreground/70">{lead.form} form</span>
          {lead.when}
        </span>
        <ChevronDown className={cn("h-5 w-5 text-foreground/40 transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>

      {open && (
        <div className="grid gap-6 border-t border-border-light px-5 py-5 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <dl className="grid gap-3 text-[14px] sm:grid-cols-2">
              {[
                ["Email", lead.email ? <a key="e" href={`mailto:${lead.email}`} className="text-accent">{lead.email}</a> : "—"],
                ["Company", lead.company],
                ["Role", lead.role],
                ["Interested in", lead.offer],
                ["Location", lead.location],
                ["Email delivery", lead.delivered === 1 ? "Sent to your inbox" : lead.delivered === 0 ? "Email failed — saved here only" : "—"],
              ].map(([k, v]) => (
                <div key={String(k)}>
                  <dt className="text-[12px] font-semibold uppercase text-foreground/45">{k}</dt>
                  <dd className="mt-0.5 break-words">{v || "—"}</dd>
                </div>
              ))}
              {extras.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[12px] font-semibold uppercase text-foreground/45">{k.replace(/_/g, " ")}</dt>
                  <dd className="mt-0.5 break-words">{v}</dd>
                </div>
              ))}
            </dl>
            {lead.message && (
              <div>
                <p className="text-[12px] font-semibold uppercase text-foreground/45">Message</p>
                <p className="mt-1 whitespace-pre-wrap rounded-xl bg-paper p-4 text-[14px] leading-relaxed">{lead.message}</p>
              </div>
            )}
            {lead.journey.length > 0 && (
              <div>
                <p className="text-[12px] font-semibold uppercase text-foreground/45">Pages they viewed before submitting</p>
                <ol className="mt-2 flex flex-wrap gap-2 text-[13px]">
                  {lead.journey.map((j, i) => (
                    <li key={i} className="rounded-full bg-blue-tint px-3 py-1">
                      {j.path} <span className="text-foreground/45">{j.time}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[12px] font-semibold uppercase text-foreground/45" htmlFor={`st-${lead.id}`}>Status</label>
              <select
                id={`st-${lead.id}`}
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  patch({ status: e.target.value });
                }}
                className="mt-1 h-11 w-full rounded-xl border border-border-light bg-white px-3 text-[15px]"
              >
                {LEAD_STATUSES.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[12px] font-semibold uppercase text-foreground/45" htmlFor={`nt-${lead.id}`}>Private notes</label>
              <textarea id={`nt-${lead.id}`} rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} className="mt-1 w-full rounded-xl border border-border-light p-3 text-[14px]" placeholder="Call notes, next step…" />
              <button onClick={() => patch({ notes })} className="mt-2 h-10 w-full rounded-xl bg-ink text-[14px] font-semibold text-white hover:bg-accent">Save notes</button>
              {saved && <p className="mt-1 text-center text-[13px] text-foreground/55">{saved}</p>}
            </div>
            <button onClick={remove} className="inline-flex items-center gap-1.5 text-[13px] font-medium text-red-600 hover:text-red-700">
              <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete submission
            </button>
          </div>
        </div>
      )}
    </li>
  );
}
