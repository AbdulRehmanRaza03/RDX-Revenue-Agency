"use client";

import { useMemo, useState } from "react";
import { BadgeCheck, Download } from "lucide-react";
import type { Market, SampleLead } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

const MARKETS: ("All" | Market)[] = ["All", "USA", "UK", "UAE"];

function toCsv(rows: SampleLead[]) {
  const head = ["Lead ID", "Company", "Website", "Industry", "Employees", "Location", "Contact", "Title", "Email", "Email status", "Buying signal", "Fit"];
  const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const lines = rows.map((r) =>
    [r.id, r.company, r.domain, r.industry, r.employees, r.location, r.contact, r.title, r.email, r.emailStatus, r.signal, r.fit].map(esc).join(",")
  );
  return ["# SAMPLE DATA - all people and companies are fictional", head.map(esc).join(","), ...lines].join("\n");
}

export function LeadTable({ leads }: { leads: SampleLead[] }) {
  const [market, setMarket] = useState<(typeof MARKETS)[number]>("All");
  const rows = useMemo(() => (market === "All" ? leads : leads.filter((l) => l.market === market)), [leads, market]);

  function download() {
    const blob = new Blob([toCsv(rows)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rdx-sample-leads.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border-light bg-white shadow-sm">
      <div className="flex flex-wrap items-center gap-3 border-b border-border-light px-4 py-3 sm:px-5">
        <div role="group" aria-label="Filter by market" className="inline-flex rounded-full bg-paper p-1">
          {MARKETS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMarket(m)}
              aria-pressed={market === m}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[14px] font-semibold transition-colors",
                market === m ? "bg-ink text-white" : "text-foreground/70 hover:text-foreground"
              )}
            >
              {m}
            </button>
          ))}
        </div>
        <p className="text-[14px] text-foreground/70" aria-live="polite">
          {rows.length} sample {rows.length === 1 ? "lead" : "leads"}
        </p>
        <button
          type="button"
          onClick={download}
          className="ml-auto inline-flex items-center gap-2 rounded-full border border-border-light px-4 py-2 text-[14px] font-semibold text-foreground hover:border-ink"
        >
          <Download className="h-4 w-4" aria-hidden="true" /> Download sample CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px] border-collapse text-left text-[14px]">
          <caption className="sr-only">Sample lead list. All people and companies are fictional.</caption>
          <thead className="bg-paper text-[13px] text-foreground/75">
            <tr>
              {["Company", "Industry", "Size", "Location", "Decision-maker", "Email", "Buying signal", "Fit"].map((h) => (
                <th key={h} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-border-light align-top hover:bg-blue-tint/40">
                <th scope="row" className="px-4 py-3.5 font-semibold text-foreground">
                  {r.company}
                  <span className="block text-[12px] font-normal text-foreground/65">{r.domain}</span>
                </th>
                <td className="px-4 py-3.5 text-foreground/80">{r.industry}</td>
                <td className="whitespace-nowrap px-4 py-3.5 text-foreground/80">{r.employees}</td>
                <td className="whitespace-nowrap px-4 py-3.5 text-foreground/80">{r.location}</td>
                <td className="px-4 py-3.5">
                  <span className="font-medium text-foreground">{r.contact}</span>
                  <span className="block text-[13px] text-foreground/70">{r.title}</span>
                </td>
                <td className="px-4 py-3.5">
                  <span className="text-foreground/85">{r.email}</span>
                  <span className="mt-0.5 flex items-center gap-1 text-[12px] font-semibold text-emerald-800">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" /> {r.emailStatus}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-foreground/80">{r.signal}</td>
                <td className="px-4 py-3.5">
                  <span
                    className={cn(
                      "inline-flex h-7 w-7 items-center justify-center rounded-full text-[13px] font-bold",
                      r.fit === "A" ? "bg-emerald-50 text-emerald-800" : "bg-blue-tint text-accent"
                    )}
                    title={r.fit === "A" ? "A: matches every ICP rule" : "B: matches most ICP rules"}
                  >
                    {r.fit}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-border-light bg-paper px-5 py-3 text-[13px] text-foreground/75">
        Sample data. Every person, company and email here is fictional (the <code>.example</code> domains cannot belong to a real
        business). Real client lists are private and never shown.
      </p>
    </div>
  );
}
