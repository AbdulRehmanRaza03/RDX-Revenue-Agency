import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { teamMembers } from "@/lib/social-proof";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";

export const metadata: Metadata = {
  title: "Our Team — B2B Lead Generation & Prospect Research Specialists",
  description:
    "Meet the specialist team behind RDX Revenue Agency — outbound strategists, data researchers, and technical deliverability experts.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Core Leadership &amp; Execution Team
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Meet our team
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-foreground/70">
              A specialized team combining data science, market intelligence,
              technical email infrastructure, and high-conversion outbound
              copywriting.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, i) => (
            <Reveal key={member.name + i} delay={i * 0.05}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-border-light bg-surface-light p-6 text-center transition-all duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                <div>
                  <div className="relative mx-auto h-24 w-24 overflow-hidden rounded-full border-2 border-accent/20 shadow-inner">
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>
                  <h2 className="mt-4 font-display text-base font-semibold text-foreground">
                    {member.name}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-accent">
                    {member.role}
                  </p>
                  <span className="mt-2.5 inline-block rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent">
                    {member.expertise}
                  </span>
                  <p className="mt-3 text-xs leading-relaxed text-foreground/70">
                    {member.bio}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-border-light bg-surface-light p-8 dark:border-border-dark dark:bg-surface-dark sm:flex-row">
            <div>
              <h3 className="font-display text-xl font-bold text-foreground">
                Want to learn more about our strategic foundation?
              </h3>
              <p className="mt-1 text-sm text-foreground/70">
                Explore our founder Abdul Rehman Raza&apos;s background in Data
                Science, software engineering, and B2B growth systems.
              </p>
            </div>
            <Link
              href="/founder"
              className="shrink-0 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              Meet Our Founder →
            </Link>
          </div>

          <div className="mt-12">
            <CtaButtons align="left" />
          </div>
        </Reveal>
      </section>
    </div>
  );
}
