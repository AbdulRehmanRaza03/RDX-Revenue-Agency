import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { testimonials } from "@/lib/social-proof";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";
import { Star, CheckCircle, ShieldCheck, ChevronRight, MessageSquareQuote } from "lucide-react";
import { baseUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Client Reviews & Verified Outbound Outcomes",
  description:
    "Read genuine reviews and verified pilot outcomes from B2B SaaS, IT services, and software development founders who partner with RDX Revenue Agency.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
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
        name: "Reviews & Testimonials",
        item: `${baseUrl}/testimonials`,
      },
    ],
  };

  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-1 text-sm text-foreground/60">
            <li>
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
            </li>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <li aria-current="page" className="text-foreground">
              Reviews &amp; Social Proof
            </li>
          </ol>
        </nav>

        {/* Header */}
        <Reveal>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3.5 py-1 text-xs font-bold text-accent">
              <ShieldCheck className="h-3.5 w-3.5" />
              Verified Client Feedback
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              What B2B founders &amp; commercial leaders say about RDX
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-foreground/75">
              Read how our research-first cold outreach and transparent
              reporting help technology companies generate consistent executive
              pipeline without damaging domain deliverability.
            </p>
          </div>
        </Reveal>

        {/* Social Proof Stats Bar */}
        <Reveal delay={0.05}>
          <div className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark sm:grid-cols-4">
            <div>
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-2 font-display text-xl font-bold text-foreground">5.0 / 5.0</p>
              <p className="text-xs text-foreground/60">Average Client Rating</p>
            </div>

            <div>
              <p className="font-display text-xl font-bold text-accent">98.2%</p>
              <p className="text-xs text-foreground/60">Average Inbox Placement</p>
            </div>

            <div>
              <p className="font-display text-xl font-bold text-success">30-Day</p>
              <p className="text-xs text-foreground/60">Proof-of-Concept Pilots</p>
            </div>

            <div>
              <p className="font-display text-xl font-bold text-foreground">Zero</p>
              <p className="text-xs text-foreground/60">Long-term lock-in</p>
            </div>
          </div>
        </Reveal>

        {/* All Reviews Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name + i} delay={i * 0.04}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-border-light bg-surface-light p-6.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg dark:border-border-dark dark:bg-surface-dark">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    {t.verified && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-0.5 text-[11px] font-semibold text-success">
                        <CheckCircle className="h-3 w-3" aria-hidden="true" />
                        Verified Pilot
                      </span>
                    )}
                  </div>

                  <blockquote className="mt-4 text-sm leading-relaxed text-foreground/80">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 flex items-center gap-3.5 border-t border-border-light/80 pt-4 dark:border-border-dark/80">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-accent/30 shadow-sm">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-foreground">{t.name}</p>
                    <p className="truncate text-xs text-foreground/60">{t.role}</p>
                    <p className="truncate text-xs font-semibold text-accent">{t.company}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* CTA Banner */}
        <Reveal delay={0.1}>
          <div className="mt-16 rounded-3xl border border-border-light bg-surface-light p-8 text-center dark:border-border-dark dark:bg-surface-dark sm:p-12">
            <MessageSquareQuote className="mx-auto h-10 w-10 text-accent" />
            <h2 className="mt-4 font-display text-2xl font-bold text-foreground sm:text-3xl">
              Ready to experience these outbound results firsthand?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-foreground/70">
              Start with a focused 30-day outbound pilot to test messaging angles, verify decision-maker data, and book qualified executive meetings.
            </p>
            <div className="mt-8 flex justify-center">
              <CtaButtons />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
