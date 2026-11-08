import Image from "next/image";
import { testimonials } from "@/lib/social-proof";
import { Reveal } from "@/components/ui/reveal";
import { Quote, CheckCircle } from "lucide-react";

/**
 * Testimonials section — verified client reviews with photos, roles, and company details.
 */
export function Testimonials() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Verified Social Proof
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              What founders &amp; sales leaders say
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground/70">
              Honest feedback from B2B businesses scaling their outbound pipeline with RDX.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name + i} delay={i * 0.05}>
              <figure className="flex h-full flex-col justify-between rounded-xl border border-border-light bg-surface-light p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                <div>
                  <div className="flex items-center justify-between">
                    <Quote className="h-6 w-6 text-accent" aria-hidden="true" />
                    {t.verified && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-medium text-success">
                        <CheckCircle className="h-3 w-3" aria-hidden="true" />
                        Verified Pilot
                      </span>
                    )}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-foreground/80">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-border-light pt-4 dark:border-border-dark">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-border-light dark:border-border-dark">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      className="object-cover"
                      sizes="44px"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="truncate text-xs text-foreground/60">{t.role}</p>
                    <p className="truncate text-xs font-medium text-accent">{t.company}</p>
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
