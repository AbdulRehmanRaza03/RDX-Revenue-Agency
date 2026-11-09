import Image from "next/image";
import Link from "next/link";
import { testimonials } from "@/lib/social-proof";
import { Reveal } from "@/components/ui/reveal";
import { Quote, CheckCircle, ArrowRight, Star } from "lucide-react";

/**
 * Testimonials section — verified client reviews with photos, roles, and company details.
 * Links to the dedicated /testimonials showcase page.
 */
export function Testimonials() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                Verified Social Proof &amp; Reviews
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                What founders &amp; sales leaders say
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-foreground/75">
                Authentic feedback from B2B software, SaaS, and professional
                services companies scaling their outbound pipeline with RDX.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-2 rounded-xl border border-border-light bg-surface-light px-5 py-3 text-xs font-bold text-accent transition-all hover:border-accent hover:shadow-md dark:border-border-dark dark:bg-surface-dark"
            >
              Explore all reviews &amp; results
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>

        {/* Reviews Grid (Top 3 on homepage, with link to all) */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.slice(0, 3).map((t, i) => (
            <Reveal key={t.name + i} delay={i * 0.05}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-border-light bg-surface-light p-6.5 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-xl dark:border-border-dark dark:bg-surface-dark">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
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
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-accent/30">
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
      </div>
    </section>
  );
}
