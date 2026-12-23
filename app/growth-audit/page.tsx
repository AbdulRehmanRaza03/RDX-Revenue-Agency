import type { Metadata } from "next";
import Image from "next/image";
import { Clock, FileCheck2, Lightbulb, Lock } from "lucide-react";
import { DiagnosticQuiz } from "@/components/diagnostic/DiagnosticQuiz";
import { SectionHeading } from "@/components/sections/blocks";
import { pexels } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Free B2B Outbound Growth Diagnostic",
  description:
    "Take a free 2-minute outbound growth diagnostic. Find out where your B2B pipeline is stalled and get a clear, actionable next step.",
  alternates: { canonical: "/growth-audit" },
};

const gets = [
  { icon: Lightbulb, title: "Where your pipeline is stuck", body: "Targeting, data, messaging, deliverability or hand-off — we point to the weakest link." },
  { icon: FileCheck2, title: "Clear next steps", body: "Practical recommendations you can act on this week, with or without us." },
  { icon: Clock, title: "Two minutes", body: "Three short steps. No call needed to see your result." },
];

export default function GrowthAuditPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Image src={pexels(7109243)} alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-25" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/85 to-ink" />
        <div className="mx-auto max-w-7xl px-4 pb-40 pt-14 sm:px-6 lg:px-8 lg:pt-20">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[14px] font-semibold">Free · 2 minutes · instant result</p>
          <h1 className="mt-6 max-w-3xl font-display text-5xl font-extrabold leading-[1.03] tracking-[-0.03em] sm:text-6xl">Find where your outbound pipeline is stuck.</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-white/75">
            Answer three short questions about your sales and outbound. You get an honest diagnosis and the most useful next step.
          </p>
        </div>
      </section>

      <section className="relative -mt-28 px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12">
          <div className="rounded-[2rem] border border-border-light bg-white p-6 shadow-[0_50px_100px_-50px_rgb(8_11_17/0.5)] sm:p-10 lg:col-span-8">
            <DiagnosticQuiz />
          </div>
          <aside className="space-y-4 lg:col-span-4 lg:pt-10">
            <p className="font-display text-xl font-bold">What you get</p>
            {gets.map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex gap-4 rounded-2xl border border-border-light bg-paper p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-white"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-foreground/65">{body}</p>
                </div>
              </div>
            ))}
            <p className="flex items-center gap-2 px-1 text-[13px] text-foreground/55">
              <Lock className="h-4 w-4" aria-hidden="true" /> Your answers are private and never shared.
            </p>
          </aside>
        </div>
      </section>

      <section className="border-t border-border-light bg-paper py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="The five places outbound usually breaks" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {["Targeting too broad", "Old or unverified data", "Generic messages", "Emails landing in spam", "Slow reply handling"].map((t) => (
              <li key={t} className="rounded-2xl bg-white p-5 text-[16px] font-semibold ring-1 ring-border-light">{t}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
