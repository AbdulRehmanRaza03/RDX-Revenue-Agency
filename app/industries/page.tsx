import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "B2B lead generation for SaaS, IT, software development, technology, and B2B service providers. Structured prospect research and personalized outreach.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <Reveal>
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Industries We Serve
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            We work with B2B companies — most often technology and service
            businesses with a deal size large enough to justify an outbound
            motion.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {siteConfig.industries.map((industry) => (
            <div
              key={industry}
              className="rounded-xl border border-border-light bg-surface-light p-5 dark:border-border-dark dark:bg-surface-dark"
            >
              <p className="font-display text-base font-semibold text-foreground">
                {industry}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Link
            href="/industries/saas-lead-generation"
            className="rounded-xl border border-accent/40 bg-accent/5 p-5 transition-colors hover:border-accent"
          >
            <p className="font-display font-semibold text-foreground">
              SaaS Lead Generation →
            </p>
            <p className="mt-1 text-sm text-foreground/70">
              Structured outbound for SaaS companies.
            </p>
          </Link>
          <Link
            href="/industries/it-lead-generation"
            className="rounded-xl border border-accent/40 bg-accent/5 p-5 transition-colors hover:border-accent"
          >
            <p className="font-display font-semibold text-foreground">
              IT & Software Lead Generation →
            </p>
            <p className="mt-1 text-sm text-foreground/70">
              Prospect research for IT and software companies.
            </p>
          </Link>
        </div>

        <div className="mt-10">
          <CtaButtons align="left" />
        </div>
      </section>
    </div>
  );
}
