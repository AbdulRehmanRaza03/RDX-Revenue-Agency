import Link from "next/link";
import { cn } from "@/lib/utils";
import { countryFlag, countryName } from "@/lib/server/request-info";

export function PageTitle({ title, lead, children }: { title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">{title}</h1>
        {lead && <p className="mt-1.5 text-[15px] text-foreground/60">{lead}</p>}
      </div>
      {children}
    </div>
  );
}

export function RangeTabs({ current, base, extra = "" }: { current: number; base: string; extra?: string }) {
  const ranges = [
    { d: 1, label: "Today" },
    { d: 7, label: "7 days" },
    { d: 30, label: "30 days" },
    { d: 90, label: "90 days" },
  ];
  return (
    <div className="inline-flex rounded-xl border border-border-light bg-white p-1">
      {ranges.map((r) => (
        <Link
          key={r.d}
          href={`${base}?range=${r.d}${extra}`}
          className={cn(
            "rounded-lg px-3.5 py-1.5 text-[14px] font-semibold transition-colors",
            current === r.d ? "bg-ink text-white" : "text-foreground/60 hover:text-foreground"
          )}
        >
          {r.label}
        </Link>
      ))}
    </div>
  );
}

export function Card({ title, children, className, action }: { title?: string; children: React.ReactNode; className?: string; action?: React.ReactNode }) {
  return (
    <section className={cn("rounded-2xl border border-border-light bg-white p-6", className)}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="text-[16px] font-bold">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function Stat({ label, value, hint, tone = "default" }: { label: string; value: string | number; hint?: string; tone?: "default" | "blue" | "green" | "live" }) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-5",
        tone === "blue" && "border-transparent bg-accent text-white",
        tone === "green" && "border-emerald-100 bg-emerald-50",
        tone === "live" && "border-border-light bg-white",
        tone === "default" && "border-border-light bg-white"
      )}
    >
      <p className={cn("flex items-center gap-2 text-[13px] font-semibold", tone === "blue" ? "text-white/75" : "text-foreground/65")}>
        {tone === "live" && <span className="h-2 w-2 animate-pulse rounded-full bg-verified" aria-hidden="true" />}
        {label}
      </p>
      <p className="mt-2 font-display text-3xl font-extrabold tracking-tight">{value}</p>
      {hint && <p className={cn("mt-1 text-[13px]", tone === "blue" ? "text-white/70" : "text-foreground/65")}>{hint}</p>}
    </div>
  );
}

export function BarList({ rows, format = (l) => l ?? "Unknown", empty = "No data yet." }: { rows: { label: string | null; visitors: number; views?: number }[]; format?: (l: string | null) => React.ReactNode; empty?: string }) {
  if (rows.length === 0) return <p className="py-6 text-center text-[14px] text-foreground/65">{empty}</p>;
  const max = Math.max(...rows.map((r) => r.visitors), 1);
  return (
    <ul className="space-y-2">
      {rows.map((r, i) => (
        <li key={`${r.label}-${i}`} className="relative overflow-hidden rounded-lg">
          <span className="absolute inset-y-0 left-0 rounded-lg bg-blue-tint" style={{ width: `${(r.visitors / max) * 100}%` }} aria-hidden="true" />
          <span className="relative flex items-center justify-between gap-3 px-3 py-2 text-[14px]">
            <span className="truncate">{format(r.label)}</span>
            <span className="shrink-0 font-semibold tabular-nums">
              {r.visitors}
              {r.views !== undefined && <span className="ml-2 font-normal text-foreground/65">{r.views} views</span>}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Country({ code }: { code: string | null }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span aria-hidden="true">{countryFlag(code === "LOCAL" ? null : code)}</span>
      {countryName(code)}
    </span>
  );
}

const fmt = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: process.env.ADMIN_TIME_ZONE ?? "Asia/Karachi" });

export function formatTime(ms: number): string {
  return fmt.format(new Date(ms));
}

export function timeAgo(ms: number): string {
  const s = Math.round((Date.now() - ms) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return `${Math.floor(s / 86400)} d ago`;
}

export function duration(ms: number | null): string {
  if (!ms) return "—";
  const s = Math.round(ms / 1000);
  if (s < 60) return `${s}s`;
  return `${Math.floor(s / 60)}m ${s % 60}s`;
}

export function DailyChart({ data }: { data: { day: string; visitors: number; pageviews: number; leads: number }[] }) {
  const max = Math.max(...data.map((d) => d.pageviews), 1);
  const H = 180;
  return (
    <div>
      <div className="flex h-[200px] items-end gap-[3px] border-b border-border-light pb-1">
        {data.map((d) => (
          <div key={d.day} className="group relative flex h-full flex-1 flex-col justify-end" title={`${d.day}: ${d.visitors} visitors, ${d.pageviews} views, ${d.leads} leads`}>
            <div className="relative w-full rounded-t-md bg-accent/20" style={{ height: `${(d.pageviews / max) * H}px` }}>
              <div className="absolute inset-x-0 bottom-0 rounded-t-md bg-accent" style={{ height: `${d.pageviews ? (d.visitors / d.pageviews) * 100 : 0}%` }} />
            </div>
            {d.leads > 0 && (
              <span className="absolute -top-1 left-1/2 flex h-5 min-w-5 -translate-x-1/2 items-center justify-center rounded-full bg-verified px-1 text-[11px] font-bold text-white">
                {d.leads}
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[12px] text-foreground/65">
        <span>{data[0]?.day}</span>
        <span>{data[data.length - 1]?.day}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-[13px] text-foreground/60">
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-accent" /> Visitors</span>
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-accent/20" /> Page views</span>
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-verified" /> Form submissions</span>
      </div>
    </div>
  );
}

export function Loading() {
  return <div className="py-20 text-center text-foreground/65">Loading…</div>;
}
