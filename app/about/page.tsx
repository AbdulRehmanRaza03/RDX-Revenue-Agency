import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, FileCheck2, MailCheck, Target } from "lucide-react";
import { CtaBand, ImageSplit, PhotoHero, SectionHeading } from "@/components/sections/blocks";
import { founder } from "@/lib/founder";
import { marketsCovered, stats, teamMembers } from "@/lib/social-proof";
import { pexels, photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "About RDX Revenue Agency",
  description:
    "RDX Revenue Agency is a research-first B2B lead generation agency helping SaaS, IT and technology companies book meetings with decision-makers in the USA, UK, UAE and Asia.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: Target, title: "Research before outreach", body: "No bought lists, no blasting. Every account is checked for fit before anyone writes to it." },
  { icon: MailCheck, title: "Protect the client’s name", body: "Separate sending domains, proper authentication and safe volumes — your main domain is never at risk." },
  { icon: FileCheck2, title: "Verified, not guessed", body: "Every email is verified and every decision-maker confirmed in role before a message goes out." },
  { icon: BarChart3, title: "Honest numbers", body: "Weekly reports show real replies and meetings — and say plainly when something isn’t working." },
];

const chapters = [
  {
    label: "The problem we kept seeing",
    title: "Good companies with empty calendars.",
    body: "Software houses, SaaS teams and IT firms with strong products — and a pipeline that depended on referrals and luck. When they tried outbound, they bought lists, sent generic emails, damaged their domains and concluded that “cold email doesn’t work”.",
    image: pexels(7792771),
  },
  {
    label: "What we decided to do differently",
    title: "Treat outbound as research, not volume.",
    body: "RDX was built around one idea: if you know exactly who to talk to and why, you need far fewer emails to start real conversations. So every campaign begins with ICP research, verified data and a reason to write — and only then outreach.",
    image: pexels(5439481),
  },
  {
    label: "How it works today",
    title: "A small, specialist team running a checked process.",
    body: "Strategy, research, deliverability, campaigns, meeting handling and reporting each have an owner. Work moves from one specialist to the next with a quality check in between, and every client sees the same clear weekly report.",
    image: pexels(6804084),
  },
];

export default function AboutPage() {
  const results = stats.filter((s) => s.approved);
  return (
    <>
      <PhotoHero
        crumbs={[{ label: "About" }]}
        eyebrow="About RDX"
        title="We help B2B companies talk to the buyers who matter."
        lead="RDX Revenue Agency is a research-first lead generation agency for SaaS, IT and technology companies. We find the right decision-makers, verify their details and start conversations that turn into meetings."
        image={photos.teamDesk}
        imageAlt="The RDX team collaborating around a desk"
        chips={marketsCovered.map((m) => m.name)}
      />

      {results.length > 0 && (
        <section className="border-b border-border-light bg-paper">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
            {results.map((s) => (
              <div key={s.label} className="border-l-2 border-accent pl-5">
                <dd className="font-display text-4xl font-extrabold tracking-tight">{s.value}{s.suffix ?? ""}</dd>
                <dt className="mt-1 text-[15px] text-foreground/60">{s.label}</dt>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our story, in three chapters" center />
          <div className="mt-16 space-y-20">
            {chapters.map((c, i) => (
              <article key={c.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={`relative aspect-[16/11] overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-45px_rgb(8_11_17/0.5)] ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" quality={85} className="object-cover" />
                </div>
                <div>
                  <p className="flex items-center gap-3 text-[15px] font-semibold text-accent">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-[14px] text-white">{i + 1}</span>
                    {c.label}
                  </p>
                  <h3 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{c.title}</h3>
                  <p className="mt-5 text-[18px] leading-relaxed text-foreground/70">{c.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink py-20 text-white sm:py-24">
        <div aria-hidden="true" className="rdx-grid absolute inset-0 -z-10 opacity-25" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="What we stand for" lead="Four rules every campaign follows — no exceptions." light />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, body }) => (
              <li key={title} className="rounded-2xl border border-white/12 bg-white/[0.05] p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
                <p className="mt-2.5 text-[16px] leading-relaxed text-white/70">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ImageSplit image={founder.photoUrl} alt={founder.name} title="Founder-led, from the first call">
        <p>
          RDX was founded by <strong className="text-foreground">{founder.name}</strong> in {founder.location.city}, {founder.location.country}. He leads strategy on every engagement and joins every first call himself.
        </p>
        <p>His background in data science and software development shapes how RDX works: structured research, clean data and workflows that can be measured.</p>
        <Link href="/founder" className="inline-flex items-center gap-2 font-semibold text-accent">
          Meet the founder <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </ImageSplit>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading title="The people behind every campaign" lead={`${teamMembers.length} in-house specialists. No anonymous freelancers.`} />
            <Link href="/team" className="inline-flex h-12 items-center rounded-md bg-ink px-6 text-[16px] font-semibold text-white hover:bg-accent">Meet the team</Link>
          </div>
          <ul className="mt-10 flex flex-wrap gap-4">
            {teamMembers.map((m) => (
              <li key={m.name} className="flex items-center gap-3 rounded-full border border-border-light bg-paper py-2 pl-2 pr-5">
                {m.photoUrl ? (
                  <Image src={m.photoUrl} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
                ) : (
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-[14px] font-bold text-white">{m.initials}</span>
                )}
                <span>
                  <span className="block text-[15px] font-semibold">{m.name}</span>
                  <span className="block text-[13px] text-foreground/55">{m.role}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Let’s see if we’re a fit." lead="A free 30-minute call with our founder. Honest advice, whether or not you work with us." image={photos.dealHandshake} />
    </>
  );
}
