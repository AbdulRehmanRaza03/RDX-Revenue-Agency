import type { Metadata } from "next";
import Image from "next/image";
import { Check, X } from "lucide-react";
import { CtaBand, PhotoHero, SectionHeading } from "@/components/sections/blocks";
import { whyChooseRdX } from "@/lib/social-proof";
import { pexels, photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Why Choose RDX for B2B Lead Generation",
  description:
    "Why companies choose RDX Revenue Agency: research-first outreach, decision-maker precision, protected domains, honest weekly reporting and no long-term lock-in.",
  alternates: { canonical: "/why-rdx" },
};

const compare = [
  ["Bought or scraped lists, sent as-is", "Accounts researched and verified by hand"],
  ["Sent from your main domain", "Separate, warmed-up sending domains"],
  ["“Hi {first_name}” templates", "A specific first line for every prospect"],
  ["Volume first — thousands of emails", "Relevance first — the right few hundred"],
  ["Reports full of open rates", "Replies, interested prospects and meetings"],
  ["3–6 month contracts upfront", "A 30-day pilot, then month to month"],
];

const firstMonth = [
  { when: "Days 1–3", title: "Strategy call & ICP", body: "We agree who to target, the offer and what counts as a qualified meeting." },
  { when: "Week 1", title: "Domains & research", body: "Sending domains set up and warming; researchers build and verify the first list." },
  { when: "Week 2", title: "Messages approved", body: "You review and approve the sequences before anything is sent." },
  { when: "Weeks 3–4", title: "Campaign live", body: "Emails go out at safe volumes; replies are sorted daily and meetings booked." },
  { when: "Day 30", title: "Pilot review", body: "We review results together and decide — honestly — whether to continue." },
];

const reasons = [
  { image: pexels(36733313), ...whyChooseRdX[0] },
  { image: pexels(8555673), ...whyChooseRdX[1] },
  { image: pexels(7109243), ...whyChooseRdX[2] },
  { image: pexels(5668512), ...whyChooseRdX[3] },
];

export default function WhyRdxPage() {
  return (
    <>
      <PhotoHero
        crumbs={[{ label: "About", href: "/about" }, { label: "Why RDX" }]}
        eyebrow="Why RDX"
        title="Outbound that respects your buyers — and your brand."
        lead="Most companies that tried cold email were burned by volume: bought lists, spam folders, damaged domains. We built RDX to do the opposite."
        image={photos.hero}
        imageAlt="A team reviewing growth results together"
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Two ways to do outbound" center lead="The difference shows up in your inbox placement, your reply rate and your reputation." />
          <div className="mt-12 overflow-hidden rounded-3xl border border-border-light">
            <div className="grid grid-cols-2 bg-paper text-[15px] font-bold">
              <p className="px-6 py-4 text-foreground/60">Typical volume agency</p>
              <p className="bg-accent px-6 py-4 text-white">RDX Revenue Agency</p>
            </div>
            {compare.map(([a, b]) => (
              <div key={a} className="grid grid-cols-2 border-t border-border-light text-[16px]">
                <p className="flex gap-3 px-6 py-4 text-foreground/60">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" aria-hidden="true" /> {a}
                </p>
                <p className="flex gap-3 bg-blue-tint/50 px-6 py-4 font-medium text-foreground">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-verified" strokeWidth={3} aria-hidden="true" /> {b}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Four reasons clients choose us" />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {reasons.map((r) => (
              <li key={r.title} className="overflow-hidden rounded-3xl border border-border-light bg-white">
                <div className="relative aspect-[16/8]">
                  <Image src={r.image} alt="" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
                </div>
                <div className="p-8">
                  <h3 className="font-display text-2xl font-bold tracking-tight">{r.title}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-foreground/70">{r.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink py-20 text-white sm:py-24">
        <div aria-hidden="true" className="rdx-grid absolute inset-0 -z-10 opacity-25" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="What your first 30 days look like" light lead="No black box. This is exactly what happens after you sign up for the pilot." />
          <ol className="mt-12 grid gap-5 md:grid-cols-5">
            {firstMonth.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-white/12 bg-white/[0.05] p-6">
                <span className={`flex h-10 w-10 items-center justify-center rounded-full font-bold ${i === firstMonth.length - 1 ? "bg-verified" : "bg-accent"}`}>{i + 1}</span>
                <p className="mt-4 text-[14px] font-semibold text-[#8db4ff]">{s.when}</p>
                <h3 className="mt-1 font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/70">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <SectionHeading title="What we won’t promise" center />
          <p className="mt-6 text-[18px] leading-relaxed text-foreground/70">
            We will never guarantee a fixed number of meetings, sales or revenue — no honest agency can, because results depend on your offer, market and timing.
            What we do promise: careful research, verified data, protected domains, real effort every week and a report that tells you the truth.
          </p>
        </div>
      </section>

      <CtaBand title="See the difference in 30 days." lead="A paid $500 pilot, no long-term contract. Plan it with us on a free call." image={photos.dealHandshake} />
    </>
  );
}
