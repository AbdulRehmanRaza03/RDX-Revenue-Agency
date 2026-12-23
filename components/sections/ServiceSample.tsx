import { CalendarCheck, CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import type { SampleKind } from "@/lib/service-content";

/** Small, clearly-labelled mock-ups of what a client receives from each service. */
export function ServiceSample({ kind }: { kind: SampleKind }) {
  if (kind === "icp") {
    const rows = [
      ["Industry", "B2B SaaS, IT services"],
      ["Company size", "20–500 employees"],
      ["Markets", "USA, UK"],
      ["Tech signals", "Uses HubSpot or Salesforce"],
      ["Buying triggers", "Raised funding in 12 months · hiring sales reps"],
      ["Decision-makers", "CEO, VP Sales, Head of Growth"],
      ["Exclude", "Agencies, companies under 10 people"],
    ];
    return (
      <div className="overflow-hidden rounded-2xl border border-border-light bg-white shadow-[0_30px_60px_-40px_rgb(8_11_17/0.4)]">
        <div className="flex items-center justify-between border-b border-border-light bg-paper px-6 py-4">
          <p className="font-display text-lg font-bold">Ideal Customer Profile — v1</p>
          <span className="rounded-full bg-white px-2.5 py-1 text-[12px] font-medium text-foreground/55">Example</span>
        </div>
        <dl className="divide-y divide-border-light">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-5 gap-4 px-6 py-3.5 text-[15px]">
              <dt className="col-span-2 font-semibold text-foreground/60">{k}</dt>
              <dd className="col-span-3 text-foreground">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="grid grid-cols-3 gap-3 border-t border-border-light p-5 text-center">
          {[["Tier 1", "bg-emerald-50 text-emerald-700"], ["Tier 2", "bg-blue-50 text-blue-700"], ["Tier 3", "bg-slate-100 text-slate-600"]].map(([t, c]) => (
            <span key={t} className={`rounded-xl py-3 text-[14px] font-bold ${c}`}>{t} accounts</span>
          ))}
        </div>
      </div>
    );
  }

  if (kind === "sheet") {
    const rows = [
      ["SaaS company A", "VP Sales", "Austin, US", "Verified", "Hiring 3 AEs"],
      ["IT services B", "Managing Director", "Leeds, UK", "Verified", "New cloud practice"],
      ["Data company C", "Head of Growth", "Dubai, UAE", "Catch-all", "Series A"],
      ["Dev agency D", "Founder", "Denver, US", "Verified", "Launched AI service"],
    ];
    return (
      <div className="overflow-hidden rounded-2xl border border-border-light bg-white shadow-[0_30px_60px_-40px_rgb(8_11_17/0.4)]">
        <div className="flex items-center justify-between border-b border-border-light bg-paper px-5 py-3.5">
          <p className="font-semibold">Prospect list — Week 1</p>
          <span className="rounded-full bg-white px-2.5 py-1 text-[12px] font-medium text-foreground/55">Placeholder data</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-[14px]">
            <thead className="bg-paper/60 text-[12px] uppercase text-foreground/50">
              <tr>
                {["Company", "Decision-maker", "Location", "Email", "Signal"].map((h) => (
                  <th key={h} className="px-4 py-2.5 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light">
              {rows.map((r) => (
                <tr key={r[0]}>
                  <td className="px-4 py-3 font-medium">{r[0]}</td>
                  <td className="px-4 py-3 text-foreground/70">{r[1]}</td>
                  <td className="px-4 py-3 text-foreground/70">{r[2]}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[12px] font-semibold ${r[3] === "Verified" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                      {r[3] === "Verified" ? <CheckCircle2 className="h-3 w-3" /> : <ShieldCheck className="h-3 w-3" />}
                      {r[3]}
                    </span>
                  </td>
                  <td className="px-4 py-3"><span className="rounded-full bg-blue-tint px-2 py-0.5 text-[12px] text-accent-hover">{r[4]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (kind === "email") {
    return (
      <div className="overflow-hidden rounded-2xl border border-border-light bg-white shadow-[0_30px_60px_-40px_rgb(8_11_17/0.4)]">
        <div className="flex items-center gap-3 border-b border-border-light bg-paper px-6 py-4">
          <Mail className="h-5 w-5 text-accent" aria-hidden="true" />
          <div className="text-[14px]">
            <p className="font-semibold">To: Sarah, VP Sales at a SaaS company</p>
            <p className="text-foreground/55">Subject: your 3 new AE roles</p>
          </div>
          <span className="ml-auto rounded-full bg-white px-2.5 py-1 text-[12px] font-medium text-foreground/55">Example</span>
        </div>
        <div className="space-y-4 px-6 py-6 text-[15px] leading-relaxed text-foreground/80">
          <p>Hi Sarah,</p>
          <p><mark className="rounded bg-blue-tint px-1 text-foreground">Saw you’re hiring three account executives in Austin</mark> — usually a sign pipeline needs to grow faster than the team can prospect.</p>
          <p>We research and book meetings with VP-level buyers for SaaS teams, so new AEs start with conversations instead of empty calendars.</p>
          <p>Worth a 20-minute look at how that would work for your market?</p>
          <p className="text-foreground/55">— Name, RDX Revenue Agency</p>
        </div>
        <div className="flex flex-wrap gap-2 border-t border-border-light px-6 py-4 text-[12px] font-semibold">
          <span className="rounded-full bg-blue-tint px-2.5 py-1 text-accent-hover">Personal first line</span>
          <span className="rounded-full bg-paper px-2.5 py-1">Under 90 words</span>
          <span className="rounded-full bg-paper px-2.5 py-1">One clear question</span>
        </div>
      </div>
    );
  }

  if (kind === "report") {
    const kpis = [["Delivered", "1,180"], ["Replies", "41"], ["Interested", "14"], ["Meetings", "5"]];
    return (
      <div className="overflow-hidden rounded-2xl border border-border-light bg-white shadow-[0_30px_60px_-40px_rgb(8_11_17/0.4)]">
        <div className="flex items-center justify-between border-b border-border-light bg-paper px-6 py-4">
          <p className="font-display text-lg font-bold">Weekly report — Week 6</p>
          <span className="rounded-full bg-white px-2.5 py-1 text-[12px] font-medium text-foreground/55">Example figures</span>
        </div>
        <div className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-4">
          {kpis.map(([k, v]) => (
            <div key={k} className="rounded-xl bg-paper p-3.5">
              <p className="text-[13px] text-foreground/55">{k}</p>
              <p className="font-display text-2xl font-extrabold">{v}</p>
            </div>
          ))}
        </div>
        <div className="space-y-2 border-t border-border-light px-6 py-5 text-[14px] text-foreground/75">
          <p className="font-semibold text-foreground">What we change next week</p>
          <p>• New first line for IT services prospects (reply rate 1.8% vs 3.9%)</p>
          <p>• Add 150 verified prospects in the UK segment</p>
          <p>• Follow up with 9 “not now” replies in 30 days</p>
        </div>
      </div>
    );
  }

  // calendar
  return (
    <div className="overflow-hidden rounded-2xl border border-border-light bg-white shadow-[0_30px_60px_-40px_rgb(8_11_17/0.4)]">
      <div className="flex items-center gap-3 border-b border-border-light bg-emerald-50 px-6 py-4">
        <CalendarCheck className="h-5 w-5 text-emerald-700" aria-hidden="true" />
        <p className="font-semibold text-emerald-800">Meeting confirmed · Tue 10:00 (EST) / 20:00 (PKT)</p>
        <span className="ml-auto rounded-full bg-white px-2.5 py-1 text-[12px] font-medium text-foreground/55">Example</span>
      </div>
      <dl className="divide-y divide-border-light text-[15px]">
        {[
          ["Who", "Head of Growth, 120-person SaaS company (US)"],
          ["Why they agreed", "Expanding into the UK, needs a pipeline there"],
          ["Asked about", "How research works for new markets; pricing"],
          ["Qualified on", "Role ✓  Company size ✓  Timing: this quarter ✓"],
          ["Reminders", "Confirmation sent · reminder 1 hour before"],
        ].map(([k, v]) => (
          <div key={k} className="grid grid-cols-5 gap-4 px-6 py-3.5">
            <dt className="col-span-2 font-semibold text-foreground/60">{k}</dt>
            <dd className="col-span-3">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
