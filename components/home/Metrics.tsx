import Image from "next/image";
import { ArrowRight, BarChart3, CalendarCheck, Inbox, Mail, MailCheck, MessageSquareReply, Sparkles } from "lucide-react";
import { principles } from "@/lib/content";
import { photos } from "@/lib/photos";

/**
 * Weekly reporting. Shows the report as it arrives — an email in the
 * client's inbox — with the flow that produces it above. Figures in the
 * report are labelled as an example.
 */
const flow = [
  { icon: BarChart3, label: "Campaign data" },
  { icon: Mail, label: "Weekly report" },
  { icon: Inbox, label: "Your inbox" },
];

const kpis = [
  { label: "Emails delivered", value: "1,180", icon: MailCheck, tone: "bg-blue-50 text-blue-700" },
  { label: "Replies", value: "41", icon: MessageSquareReply, tone: "bg-violet-50 text-violet-700" },
  { label: "Interested", value: "14", icon: Sparkles, tone: "bg-amber-50 text-amber-700" },
  { label: "Meetings booked", value: "5", icon: CalendarCheck, tone: "bg-emerald-50 text-emerald-700" },
];

/** Example meetings per week, weeks 1–6, for the mini chart. */
const weekly = [0, 1, 2, 3, 4, 5];

const replies = [
  { label: "Interested", pct: 34, color: "bg-verified" },
  { label: "Not now", pct: 41, color: "bg-accent" },
  { label: "Not a fit", pct: 25, color: "bg-foreground/25" },
];

export function Metrics() {
  return (
    <section
      aria-labelledby="report-heading"
      className="relative isolate overflow-hidden bg-gradient-to-b from-blue-tint/70 via-white to-white py-24 sm:py-28"
    >
      <div aria-hidden="true" className="rdx-grid-light absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <h2
            id="report-heading"
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-5xl"
          >
            A weekly report you can forward to your CEO.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-foreground/70 sm:text-xl">
            No vanity open rates. Every week you see what reached the inbox,
            who replied, what they said and which meetings came from it.
          </p>

          <dl className="mt-10 space-y-6">
            {principles.map((p) => (
              <div key={p.title} className="flex gap-4">
                <span aria-hidden="true" className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-accent" />
                <div>
                  <dt className="text-[18px] font-semibold text-foreground">{p.title}</dt>
                  <dd className="mt-1 text-[16px] leading-relaxed text-foreground/65">{p.description}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-7">
          {/* Workflow */}
          <ol className="mb-6 flex flex-wrap items-center gap-3">
            {flow.map((f, i) => (
              <li key={f.label} className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-border-light bg-white px-4 py-2 text-[15px] font-semibold text-foreground shadow-sm">
                  <f.icon className="h-4 w-4 text-accent" aria-hidden="true" />
                  {f.label}
                </span>
                {i < flow.length - 1 && <ArrowRight className="h-4 w-4 text-foreground/35" aria-hidden="true" />}
              </li>
            ))}
          </ol>

          {/* Email, over a photo panel */}
          <div className="relative rounded-[2rem] p-4 sm:p-8">
          <div className="absolute inset-0 -z-10 overflow-hidden rounded-[2rem]">
            <Image src={photos.analytics} alt="" fill sizes="(min-width: 1024px) 55vw, 100vw" quality={80} className="object-cover" />
            <div className="absolute inset-0 bg-ink/45" aria-hidden="true" />
          </div>
          <div className="overflow-hidden rounded-2xl border border-border-light bg-white shadow-[0_40px_80px_-40px_rgb(8_11_17/0.35)]">
            <div className="border-b border-border-light px-6 py-5 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-xl font-bold tracking-tight text-foreground">
                  Weekly campaign report — Week 6
                </p>
                <span className="rounded-full bg-paper px-3 py-1 text-[12px] font-medium text-foreground/55">Example report</span>
              </div>
              <p className="mt-1.5 text-[15px] text-foreground/60">From RDX Revenue Agency · to you and your sales lead</p>
            </div>

            <div className="px-6 py-7 sm:px-8">
              <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {kpis.map((k) => (
                  <div key={k.label} className={`rounded-xl p-4 ${k.tone}`}>
                    <dt className="flex items-center gap-1.5 text-[14px] font-medium">
                      <k.icon className="h-4 w-4" aria-hidden="true" />
                      {k.label}
                    </dt>
                    <dd className="mt-1 font-display text-3xl font-extrabold tracking-tight text-foreground">{k.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7">
                <p className="text-[16px] font-semibold text-foreground">Meetings booked by week</p>
                <div className="mt-3 flex h-28 items-end gap-3 rounded-xl bg-paper px-4 pb-3 pt-4">
                  {weekly.map((v, i) => (
                    <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                      <span className="text-[12px] font-semibold text-foreground/60">{v}</span>
                      <span
                        className={`w-full rounded-md ${i === weekly.length - 1 ? "bg-accent" : "bg-accent/35"}`}
                        style={{ height: `${Math.max(v, 0.3) * 12}px` }}
                      />
                      <span className="text-[12px] text-foreground/50">W{i + 1}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7">
                <p className="flex items-center gap-2 text-[16px] font-semibold text-foreground">
                  <MessageSquareReply className="h-4 w-4 text-accent" aria-hidden="true" />
                  Every reply, sorted
                </p>
                <div className="mt-3 flex h-3 overflow-hidden rounded-full">
                  {replies.map((r) => (
                    <span key={r.label} className={r.color} style={{ width: `${r.pct}%` }} />
                  ))}
                </div>
                <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[14px] text-foreground/70">
                  {replies.map((r) => (
                    <li key={r.label} className="flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${r.color}`} aria-hidden="true" />
                      {r.label} {r.pct}%
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 rounded-xl border border-border-light p-5">
                <p className="text-[16px] font-semibold text-foreground">Next week</p>
                <ul className="mt-2 space-y-1.5 text-[15px] text-foreground/70">
                  <li>Follow up with 9 &ldquo;not now&rdquo; replies in 30 days</li>
                  <li>Test a new first line for IT services prospects</li>
                  <li>Add 150 verified prospects in the UK segment</li>
                </ul>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
