import { testimonials } from "@/lib/social-proof";
import { Reveal } from "@/components/ui/reveal";
import { Quote } from "lucide-react";

/**
 * Testimonials section — placeholder quotes to be replaced with real
 * client testimonials.
 */
export function Testimonials() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              What clients say
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground/70">
              Real feedback from the businesses we work with.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name + i} delay={i * 0.05}>
              <figure className="h-full rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
                <Quote className="h-6 w-6 text-accent" aria-hidden="true" />
                <blockquote className="mt-3 text-sm leading-relaxed text-foreground/80">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 font-display text-sm font-bold text-accent">
                    {t.avatarInitials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-foreground/60">{t.role}</p>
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
