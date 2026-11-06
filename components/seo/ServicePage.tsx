import Link from "next/link";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { CtaButtons } from "@/components/ui/cta-buttons";
import { Reveal } from "@/components/ui/reveal";

interface ServicePageProps {
  title: string;
  intro: string;
  deliverables: string[];
  faqs?: { q: string; a: string }[];
}

/**
 * Reusable service page layout — consistent, SEO-friendly service pages.
 * Each service page has: H1, intro, deliverables, CTA, and optional FAQs +
 * Service structured data.
 */
export function ServicePage({ title, intro, deliverables, faqs = [] }: ServicePageProps) {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: title,
    provider: {
      "@type": "Organization",
      name: "RDX Revenue Agency",
    },
    description: intro,
  };

  return (
    <div className="bg-background">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-1 text-sm text-foreground/60">
            <li>
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
            </li>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <li>
              <Link href="/services" className="hover:text-foreground">
                Services
              </Link>
            </li>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <li aria-current="page" className="text-foreground">
              {title}
            </li>
          </ol>
        </nav>

        {/* Service JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
        />

        <Reveal>
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            {intro}
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <ul className="mt-8 flex flex-col gap-3">
            {deliverables.map((d) => (
              <li
                key={d}
                className="flex items-start gap-3 rounded-lg border border-border-light bg-surface-light p-4 dark:border-border-dark dark:bg-surface-dark"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span className="text-foreground/80">{d}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10">
            <CtaButtons align="left" />
          </div>
        </Reveal>

        {faqs.length > 0 && (
          <div className="mt-14">
            <h2 className="font-display text-2xl font-bold text-foreground">
              Frequently asked questions
            </h2>
            <div className="mt-5 flex flex-col gap-3">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-xl border border-border-light bg-surface-light dark:border-border-dark dark:bg-surface-dark"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-display text-base font-semibold text-foreground">
                    {faq.q}
                    <span
                      className="text-accent transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-relaxed text-foreground/70">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
