import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CheckCircle2, LineChart, MailCheck, PenLine, Target } from "lucide-react";
import { CtaBand, PhotoHero, SectionHeading } from "@/components/sections/blocks";
import { teamMembers, type TeamMember } from "@/lib/social-proof";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Meet the RDX Team",
  description:
    "The in-house team behind every RDX campaign: strategy, deliverability, campaign operations, meeting handling and client reporting.",
  alternates: { canonical: "/team" },
};

/** The order a campaign moves through the team, and what each person does at that moment. */
const chapters: { match: string; icon: typeof Target; moment: string; story: string }[] = [
  {
    match: "Abdul Rehman Raza",
    icon: Target,
    moment: "Day 1 — the strategy call",
    story: "Your campaign starts with Abdul. On the first call he learns your offer, best customers and target markets, then turns them into an ideal customer profile and a campaign plan.",
  },
  {
    match: "Danish Akram",
    icon: MailCheck,
    moment: "Week 1 — the sending setup",
    story: "Before a single email goes out, Danish sets up separate sending domains and inboxes, configures SPF, DKIM and DMARC and starts warming them up — so your main domain is never at risk.",
  },
  {
    match: "Ayesha Sikandar",
    icon: PenLine,
    moment: "Weeks 2–3 — campaigns go live",
    story: "Ayesha runs the daily campaign: sequences scheduled, sending volumes kept safe, inboxes rotated and every positive reply picked up quickly.",
  },
  {
    match: "Taha Asif",
    icon: CalendarCheck,
    moment: "When a prospect says yes",
    story: "When a prospect says yes, Taha manages the booked meeting, moves interested prospects toward a signed deal and coordinates the hand-off to the delivery team.",
  },
  {
    match: "Bisma Asif",
    icon: LineChart,
    moment: "Every Monday — your report",
    story: "Bisma sends your weekly report, tracks how replies turn into meetings, and runs the review where we decide what to change next.",
  },
];

function Avatar({ m, size = 96 }: { m: TeamMember; size?: number }) {
  return m.photoUrl ? (
    <Image src={m.photoUrl} alt={m.name} width={size} height={size} className="rounded-2xl object-cover" style={{ width: size, height: size }} />
  ) : (
    <span className="flex items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-hover font-display font-bold text-white" style={{ width: size, height: size, fontSize: size / 3 }}>
      {m.initials}
    </span>
  );
}

export default function TeamPage() {
  const ordered = chapters
    .map((c) => ({ ...c, member: teamMembers.find((m) => m.name === c.match) }))
    .filter((c): c is typeof c & { member: TeamMember } => Boolean(c.member));
  const extra = teamMembers.filter((m) => !chapters.some((c) => c.match === m.name));

  return (
    <>
      <PhotoHero
        crumbs={[{ label: "About", href: "/about" }, { label: "Team" }]}
        eyebrow={`${teamMembers.length} in-house specialists`}
        title="Meet the people who run your campaign."
        lead="No anonymous freelancers and no hand-offs to a call center. Each stage of your campaign has one owner — here is who they are, in the order you’ll meet their work."
        image={photos.teamDesk}
        imageAlt="The RDX team working together"
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Your campaign, from first call to booked meeting" center lead="Follow a campaign through the team." />
          <ol className="relative mt-16">
            <div aria-hidden="true" className="absolute bottom-0 left-[3rem] top-0 hidden w-0.5 bg-gradient-to-b from-accent via-accent/40 to-verified sm:block" />
            {ordered.map(({ member: m, icon: Icon, moment, story }) => (
              <li key={m.name} className="relative pb-12 last:pb-0 sm:pl-28">
                <div className="absolute left-0 top-0 hidden sm:block">
                  <div className="relative">
                    <Avatar m={m} />
                    <span className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full bg-white text-accent shadow-md ring-1 ring-border-light">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
                <article className="rounded-3xl border border-border-light bg-paper p-7 sm:ml-4 sm:p-8">
                  <div className="flex items-center gap-4 sm:hidden">
                    <Avatar m={m} size={64} />
                  </div>
                  <p className="mt-4 text-[14px] font-semibold text-accent sm:mt-0">{moment}</p>
                  <h3 className="mt-1 font-display text-2xl font-bold tracking-tight">{m.name}</h3>
                  <p className="text-[15px] font-medium text-foreground/60">{m.role}</p>
                  <p className="mt-4 text-[17px] leading-relaxed text-foreground/80">{story}</p>
                  <div className="mt-6 grid gap-6 border-t border-border-light pt-6 md:grid-cols-2">
                    <div>
                      <p className="text-[13px] font-semibold text-foreground/50">Owns</p>
                      <ul className="mt-2 space-y-2">
                        {m.responsibilities.map((r) => (
                          <li key={r} className="flex gap-2 text-[15px] text-foreground/75">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-verified" aria-hidden="true" />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold text-foreground/50">Focus</p>
                      <p className="mt-2 inline-block rounded-full bg-white px-3 py-1.5 text-[14px] font-medium ring-1 ring-border-light">{m.expertise}</p>
                      <p className="mt-3 text-[15px] leading-relaxed text-foreground/65">{m.bio}</p>
                    </div>
                  </div>
                  {m.isFounder && (
                    <Link href="/founder" className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent">
                      Read the founder’s story <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </article>
              </li>
            ))}
          </ol>

          {extra.length > 0 && (
            <ul className="mt-12 grid gap-5 sm:grid-cols-2">
              {extra.map((m) => (
                <li key={m.name} className="flex gap-5 rounded-3xl border border-border-light bg-paper p-6">
                  <Avatar m={m} size={72} />
                  <div>
                    <p className="font-display text-xl font-bold">{m.name}</p>
                    <p className="text-[15px] text-accent">{m.role}</p>
                    <p className="mt-2 text-[15px] text-foreground/70">{m.bio}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink py-20 text-white">
        <Image src={photos.softwareTeam} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-25" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Why one owner per stage matters" light lead="When something needs fixing, you know exactly who fixes it — and nothing falls between two people." />
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {["A quality check between every stage", "One weekly report with everyone’s work in it", "Direct access to the founder on every account"].map((t) => (
              <li key={t} className="rounded-2xl border border-white/15 bg-white/[0.07] p-6 text-[17px] font-semibold backdrop-blur">{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Want this team on your pipeline?" lead="Start with a 30-day pilot and see how the team works before any monthly commitment." image={photos.dealHandshake} />
    </>
  );
}
