import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/lib/social-proof";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";

export const metadata: Metadata = {
  title: "Case Studies & Outbound Results",
  description:
    "See how RDX Revenue Agency helps B2B SaaS, IT services, and technology companies build structured lead generation processes with research-backed outreach.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Proven Delivery Frameworks
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Case studies &amp; client outcomes
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-foreground/70">
              Real examples of how we engineer predictable outbound pipelines
              through precise ICP mapping, clean contact verification, and
              personalized messaging.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {caseStudies.map((cs, i) => (
            <Reveal key={cs.slug} delay={i * 0.06}>
              <Link
                href={`/case-studies/${cs.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-border-light bg-surface-light transition-all duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg dark:border-border-dark dark:bg-surface-dark"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={cs.image}
                    alt={cs.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute left-3 top-3 rounded-full bg-primary-dark/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                    {cs.industry}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-lg font-bold text-foreground transition-colors group-hover:text-accent">
                    {cs.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-foreground/70">
                    {cs.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-2 border-t border-border-light pt-4 dark:border-border-dark">
                    {cs.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="font-display text-base font-bold text-accent">{m.value}</p>
                        <p className="line-clamp-1 text-[11px] text-foreground/60">{m.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-accent">
                    Read full case study
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 rounded-2xl border border-border-light bg-surface-light p-8 dark:border-border-dark dark:bg-surface-dark">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div>
                <h3 className="font-display text-xl font-bold text-foreground">
                  Ready to see what outbound can generate for your company?
                </h3>
                <p className="mt-1 text-sm text-foreground/70">
                  Book a quick 20-minute discovery call or run our interactive Growth Diagnostic.
                </p>
              </div>
              <CtaButtons />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
