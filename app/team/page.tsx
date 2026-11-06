import type { Metadata } from "next";
import Link from "next/link";
import { teamMembers } from "@/lib/social-proof";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the team behind RDX Revenue Agency — the people who research, verify, and coordinate your B2B outreach.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Our team
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-foreground/70">
              A focused team that combines research, outreach, and operations
              to deliver a structured B2B lead generation process.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, i) => (
            <Reveal key={member.name + i} delay={i * 0.05}>
              <div className="h-full rounded-xl border border-border-light bg-surface-light p-6 text-center dark:border-border-dark dark:bg-surface-dark">
                <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent/10 font-display text-2xl font-bold text-accent">
                  {member.initials}
                </span>
                <h2 className="mt-4 font-display text-base font-semibold text-foreground">
                  {member.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-accent">{member.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {member.bio}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12">
            <Link
              href="/founder"
              className="text-sm font-medium text-accent hover:text-accent-hover"
            >
              Meet our founder, Abdul Rehman Raza →
            </Link>
          </div>
          <div className="mt-6"><CtaButtons align="left" /></div>
        </Reveal>
      </section>
    </div>
  );
}
