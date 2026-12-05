import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, CheckCircle2, ArrowLeft } from "lucide-react";
import { caseStudies } from "@/lib/social-proof";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";
import { baseUrl } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// No generateStaticParams here: the list of approved, consent-backed case
// studies is empty (and expected to grow over time), so this route is rendered
// dynamically. Unknown slugs return notFound().
export const instant = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug && c.approved && c.nameUseConsent);
  if (!cs) return {};

  return {
    title: `${cs.title} — Case Study`,
    description: cs.summary,
    alternates: { canonical: `/case-studies/${cs.slug}` },
    openGraph: {
      type: "article",
      title: `${cs.title} | RDX Revenue Agency`,
      description: cs.summary,
      images: cs.image
        ? [
            {
              url: cs.image,
              width: 1200,
              height: 630,
              alt: cs.title,
            },
          ]
        : undefined,
    },
  };
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug && c.approved && c.nameUseConsent);
  if (!cs) notFound();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Case Studies",
        item: `${baseUrl}/case-studies`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: cs.title,
      },
    ],
  };

  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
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
              <Link href="/case-studies" className="hover:text-foreground">
                Case Studies
              </Link>
            </li>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <li aria-current="page" className="truncate text-foreground">
              {cs.title}
            </li>
          </ol>
        </nav>

        {/* Back Link */}
        <Link
          href="/case-studies"
          className="mb-8 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to all case studies
        </Link>

        {/* Header */}
        <Reveal>
          <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
            {cs.industry}
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {cs.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-foreground/75">
            {cs.summary}
          </p>
        </Reveal>

        {/* Hero Image */}
        {cs.image && (
          <Reveal delay={0.05}>
            <div className="relative mt-8 h-64 overflow-hidden rounded-2xl border border-border-light shadow-sm dark:border-border-dark sm:h-96">
              <Image
                src={cs.image}
                alt={cs.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 896px) 100vw, 896px"
              />
            </div>
          </Reveal>
        )}

        {/* Key Metrics Grid */}
        <Reveal delay={0.1}>
          <div className="mt-8 grid grid-cols-1 gap-4 rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark sm:grid-cols-3">
            {cs.metrics.map((m) => (
              <div key={m.label} className="text-center sm:text-left">
                <p className="font-display text-3xl font-bold text-accent">
                  {m.value}
                </p>
                <p className="mt-1 text-xs font-medium text-foreground/60">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Story Section: Challenge, Approach, Result */}
        <div className="mt-12 flex flex-col gap-10">
          <Reveal>
            <section className="rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
              <h2 className="font-display text-xl font-bold text-foreground">
                The Outbound Challenge
              </h2>
              <p className="mt-3 text-base leading-relaxed text-foreground/80">
                {cs.challenge}
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section className="rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
              <h2 className="font-display text-xl font-bold text-foreground">
                The RDX Strategic Approach
              </h2>
              <p className="mt-3 text-base leading-relaxed text-foreground/80">
                {cs.approach}
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section className="rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
              <h2 className="font-display text-xl font-bold text-foreground">
                Measurable Impact &amp; Results
              </h2>
              <p className="mt-3 text-base leading-relaxed text-foreground/80">
                {cs.result}
              </p>
            </section>
          </Reveal>

          {/* Key Deliverables Delivered */}
          <Reveal>
            <section className="rounded-xl border border-accent/20 bg-accent/5 p-6">
              <h2 className="font-display text-xl font-bold text-foreground">
                Verified Deliverables Produced
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {cs.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-sm text-foreground/80">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        </div>

        {/* Bottom Call to Action */}
        <Reveal delay={0.1}>
          <div className="mt-16 rounded-2xl border border-border-light bg-surface-light p-8 text-center dark:border-border-dark dark:bg-surface-dark">
            <h3 className="font-display text-2xl font-bold text-foreground">
              Ready to replicate these outbound results for your pipeline?
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-foreground/70">
              Let&apos;s evaluate your current ICP, deliverability setup, and prospect research during a 20-minute discovery consultation.
            </p>
            <div className="mt-6 flex justify-center">
              <CtaButtons />
            </div>
          </div>
        </Reveal>
      </article>
    </div>
  );
}
