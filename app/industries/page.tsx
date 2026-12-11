import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/lib/industries";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";

export const metadata: Metadata = {
  title: "B2B Lead Generation by Industry — SaaS, IT & Tech | RDX Revenue Agency",
  description:
    "B2B lead generation for SaaS, IT services, software development, and technology companies. Tailored prospect research and personalized outreach.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Industries We Serve
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-foreground/70">
              We work with B2B technology and service businesses — tailoring
              prospect research, decision-maker identification, and outreach to
              each industry&apos;s business model.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, i) => (
            <Reveal key={industry.slug} delay={i * 0.05}>
              <Link
                href={`/industries/${industry.slug}`}
                className="group block h-full overflow-hidden rounded-xl border border-border-light bg-surface-light transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-md dark:border-border-dark dark:bg-surface-dark"
              >
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={industry.image}
                    alt={industry.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <h2 className="font-display text-lg font-semibold text-foreground">
                    {industry.name}
                  </h2>
                  <p className="mt-1 text-sm text-foreground/60">
                    {industry.tagline}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent">
                    View approach
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12">
            <CtaButtons align="left" />
          </div>
        </Reveal>
      </section>
    </div>
  );
}
