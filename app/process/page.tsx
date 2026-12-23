import type { Metadata } from "next";
import Image from "next/image";
import { CalendarCheck, FileSearch, Handshake, LineChart, Mail, Search, ShieldCheck, Users } from "lucide-react";
import { CtaBand, PhotoHero, SectionHeading, VideoBand } from "@/components/sections/blocks";
import { pexels, photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Our B2B Lead Generation Process",
  description:
    "How an RDX campaign runs from the first call to booked meetings: onboarding, ICP research, company discovery, decision-maker research, verification, outreach, monitoring and reporting.",
  alternates: { canonical: "/process" },
};

const phases = [
  {
    phase: "Phase 1 · Plan",
    when: "Week 1",
    image: pexels(5439481),
    summary: "We learn your business and decide exactly who to target.",
    stages: [
      { icon: Handshake, title: "Client onboarding", body: "A strategy call about your offer, best customers, deal size and what a qualified meeting means for you.", you: "A 45-minute call and access to your calendar" },
      { icon: Search, title: "ICP & market research", body: "We define your ideal customer profile, map the market in each region and agree on buying signals.", you: "Approve the ICP document" },
    ],
  },
  {
    phase: "Phase 2 · Build",
    when: "Weeks 1–2",
    image: pexels(36733313),
    summary: "We build a clean, verified list — and a safe way to email it.",
    stages: [
      { icon: FileSearch, title: "Company discovery", body: "Matching companies are pulled from several data sources, researched and ranked by fit and signal.", you: "Nothing — we do it" },
      { icon: Users, title: "Decision-maker identification", body: "Founders, CEOs, directors and the people who influence them, confirmed as still in role.", you: "Nothing — we do it" },
      { icon: ShieldCheck, title: "Verification & sending setup", body: "Emails verified in several steps; separate domains set up with SPF, DKIM and DMARC and warmed up.", you: "Approve the sending domains" },
    ],
  },
  {
    phase: "Phase 3 · Launch",
    when: "Weeks 3–4",
    image: pexels(4174742),
    summary: "Personal messages go out at a pace that protects your reputation.",
    stages: [
      { icon: Mail, title: "Personalized outreach", body: "Sequences written around each prospect’s research, sent in their business hours, followed up over 2–3 weeks.", you: "Approve the messages before launch" },
      { icon: CalendarCheck, title: "Reply handling & booking", body: "Replies sorted daily; interested prospects qualified and booked into your calendar with a short brief.", you: "Show up to the meetings" },
    ],
  },
  {
    phase: "Phase 4 · Improve",
    when: "Every week",
    image: pexels(7109243),
    summary: "We measure, report honestly and make the next week better.",
    stages: [
      { icon: LineChart, title: "Monitoring & reporting", body: "Inbox health checked daily; a weekly report on delivered emails, replies, interest and meetings — with next week’s changes.", you: "Read a 5-minute report" },
    ],
  },
];

export default function ProcessPage() {
  return (
    <>
      <PhotoHero
        crumbs={[{ label: "Process" }]}
        eyebrow="Our process"
        title="How an RDX campaign runs, from first call to booked meeting."
        lead="Four phases and eight stages, the same for every client. You always know what is happening, what you need to do and what you get."
        image={photos.hero}
        imageAlt="A team planning an outbound campaign"
        chips={["Plan", "Build", "Launch", "Improve"]}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="The four phases" center lead="Each phase ends with something you can see and approve." />
          <div className="mt-16 space-y-16">
            {phases.map((p, i) => (
              <article key={p.phase} className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
                  <div className="lg:sticky lg:top-28">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
                      <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                      <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-1.5 text-[14px] font-bold text-ink shadow">{p.when}</span>
                    </div>
                    <p className="mt-6 text-[15px] font-bold text-accent">{p.phase}</p>
                    <h3 className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight">{p.summary}</h3>
                  </div>
                </div>
                <ol className="space-y-5 lg:col-span-7">
                  {p.stages.map(({ icon: Icon, title, body, you }) => (
                    <li key={title} className="rounded-3xl border border-border-light bg-paper p-7">
                      <div className="flex items-start gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-white">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <div>
                          <h4 className="font-display text-xl font-bold tracking-tight">{title}</h4>
                          <p className="mt-2 text-[16px] leading-relaxed text-foreground/70">{body}</p>
                          <p className="mt-4 inline-flex rounded-full bg-white px-3 py-1.5 text-[14px] text-foreground/70 ring-1 ring-border-light">
                            <strong className="mr-1.5 text-foreground">Your part:</strong> {you}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </section>

      <VideoBand src="https://videos.pexels.com/video-files/3209828/3209828-hd_1920_1080_25fps.mp4" caption="Research first, outreach second — every single campaign." poster={photos.analytics} />

      <section className="bg-ink py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Quality checks between every stage" light lead="Nothing moves forward until it passes." />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["ICP approved by you", "before research starts"],
              ["Sample of every list re-checked", "by a second researcher"],
              ["Bounce risk under control", "before any email is sent"],
              ["Messages approved by you", "before launch"],
            ].map(([t, d]) => (
              <li key={t} className="rounded-2xl border border-white/12 bg-white/[0.05] p-6">
                <p className="font-display text-lg font-bold">{t}</p>
                <p className="mt-1 text-[15px] text-white/65">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Start phase 1 this week." lead="Book a free 30-minute strategy call. That call is the onboarding step." image={photos.dealHandshake} />
    </>
  );
}
