import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2 } from "lucide-react";
import { CtaBand, PhotoHero, SectionHeading } from "@/components/sections/blocks";
import { caseStudies, marketsCovered, stats } from "@/lib/social-proof";
import { pexels, photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Results — Leads Generated, Meetings Booked & Markets Covered",
  description:
    "RDX Revenue Agency results to date: 5,000+ leads generated, 10+ qualified meetings booked, 4+ active client partnerships, across the USA, UK, UAE and Asia.",
  alternates: { canonical: "/results" },
};

const marketImages: Record<string, string> = {
  "United States": pexels(36733316),
  "United Kingdom": pexels(5439481),
  "United Arab Emirates": pexels(8204363),
  Asia: pexels(6804071),
};

const howCounted = [
  { title: "Leads generated", body: "Researched, verified prospect records delivered to clients — each one checked for ICP fit and a valid business email." },
  { title: "Qualified meetings", body: "Counted only when a prospect who matched the agreed criteria accepted a call with the client." },
  { title: "Active partnerships", body: "Clients and agency partners with an ongoing engagement at the date shown." },
];

export default function ResultsPage() {
  const approved = stats.filter((s) => s.approved);
  const asOf = approved[0]?.asOf;
  const study = caseStudies.find((c) => c.approved && c.nameUseConsent);

  return (
    <>
      <PhotoHero
        crumbs={[{ label: "Results" }]}
        eyebrow={asOf ? `Results as of ${asOf}` : "Results"}
        title="Results so far — counted honestly."
        lead="What our outbound work has produced for clients across four markets, counted from campaign records the same way we report to clients."
        image={pexels(36733313)}
        imageAlt="A team reviewing campaign results"
      />

      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div aria-hidden="true" className="rdx-grid absolute inset-0 -z-10 opacity-40" />
        <div aria-hidden="true" className="absolute -top-32 left-1/2 -z-10 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-accent/30 blur-[120px]" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {approved.map((s) => (
              <div key={s.label} className="rounded-3xl border border-white/12 bg-white/[0.05] p-8">
                <dd className="font-display text-6xl font-extrabold tracking-[-0.03em]">
                  {s.value}
                  {s.suffix && <span className="text-[#8db4ff]">{s.suffix}</span>}
                </dd>
                <dt className="mt-4 text-[16px] leading-snug text-white/70">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {study && (
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading title="Featured case study" lead="One engagement, told from start to finish." />
            <Link href={`/case-studies/${study.slug}`} className="group mt-10 grid overflow-hidden rounded-[2rem] border border-border-light bg-paper transition-shadow hover:shadow-[0_40px_80px_-45px_rgb(11_95_255/0.5)] lg:grid-cols-2">
              <div className="relative min-h-[300px]">
                <Image src={study.image ?? photos.softwareTeam} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-8 sm:p-12">
                <p className="text-[14px] font-semibold text-accent">{study.industry}</p>
                <h3 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight group-hover:text-accent">{study.title}</h3>
                <p className="mt-4 text-[17px] leading-relaxed text-foreground/70">{study.summary}</p>
                {study.markets && (
                  <p className="mt-5 flex flex-wrap gap-2">
                    {study.markets.map((m) => (
                      <span key={m} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[14px] font-medium ring-1 ring-border-light">
                        <Globe2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" /> {m}
                      </span>
                    ))}
                  </p>
                )}
                <span className="mt-8 inline-flex items-center gap-2 rounded-md bg-ink px-6 py-3 text-[16px] font-semibold text-white group-hover:bg-accent">
                  Read the full case study <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section className="bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Where we run campaigns" lead="Each market gets its own research, sending schedule and compliance rules." />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {marketsCovered.map((m) => (
              <li key={m.name} className="overflow-hidden rounded-3xl border border-border-light bg-white">
                <div className="relative aspect-[4/3]">
                  <Image src={marketImages[m.name] ?? photos.hero} alt="" fill sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <p className="font-display text-xl font-bold">{m.name}</p>
                  <p className="mt-1.5 text-[15px] text-foreground/60">{m.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <SectionHeading title="How we count" lead="Numbers only mean something if you know how they were counted." />
          </div>
          <ul className="space-y-4 lg:col-span-8">
            {howCounted.map((h) => (
              <li key={h.title} className="flex gap-4 rounded-2xl border border-border-light bg-paper p-6">
                <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-verified" aria-hidden="true" />
                <div>
                  <p className="font-display text-xl font-bold">{h.title}</p>
                  <p className="mt-1.5 text-[16px] leading-relaxed text-foreground/70">{h.body}</p>
                </div>
              </li>
            ))}
            <li className="px-2 text-[15px] text-foreground/55">
              Results depend on each client’s market and offer, so we never promise a fixed number. <Link href="/process" className="font-semibold text-accent">See our full process</Link>.
            </li>
          </ul>
        </div>
      </section>

      <CtaBand title="Want results like these in your market?" lead="Start with a paid 30-day pilot. We plan it with you on a free call." image={photos.dealHandshake} />
    </>
  );
}
