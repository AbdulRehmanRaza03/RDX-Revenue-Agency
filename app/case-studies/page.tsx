import type { Metadata } from "next";
import { caseStudies } from "@/lib/social-proof";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "See how RDX Revenue Agency helps B2B companies build structured lead generation processes with research-backed outreach.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Case studies
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-foreground/70">
              Real examples of how we help B2B companies build a structured,
              research-backed outbound process.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {caseStudies.map((cs, i) => (
            <Reveal key={cs.slug} delay={i * 0.06}>
              <article className="flex h-full flex-col rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
                <span className="text-xs font-medium text-accent">{cs.industry}</span>
                <h2 className="mt-2 font-display text-lg font-semibold text-foreground">
                  {cs.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {cs.summary}
                </p>

                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-border-light pt-5 dark:border-border-dark">
                  {cs.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="font-display text-lg font-bold text-accent">{m.value}</p>
                      <p className="text-xs text-foreground/60">{m.label}</p>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12"><CtaButtons align="left" /></div>
        </Reveal>
      </section>
    </div>
  );
}
