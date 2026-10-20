import { principles, commitments } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import {
  ShieldCheck,
  Database,
  Unlock,
  Eye,
  CalendarCheck,
  type LucideIcon,
} from "lucide-react";

const principleIcons: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  data: Database,
  lock: Unlock,
  transparency: Eye,
};

/**
 * Trust & credibility section (Phase 4).
 * Honest operating principles + deliverable commitments — no fake logos,
 * testimonials, metrics, or endorsements (Section 3/4 honesty rules).
 */
export function Trust() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              How we operate
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground/70">
              Four principles guide every engagement — and they never change
              whether you run a pilot or scale to a full program.
            </p>
          </div>
        </Reveal>

        {/* Principles */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => {
            const Icon = principleIcons[p.icon] ?? ShieldCheck;
            return (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="group h-full rounded-xl border border-border-light bg-surface-light p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10">
                    <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                    {p.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Commitments */}
        <Reveal delay={0.1}>
          <div className="mt-16 rounded-2xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark sm:p-8">
            <div className="flex items-center gap-3">
              <CalendarCheck className="h-5 w-5 text-accent" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-foreground">
                What you can expect
              </h3>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {commitments.map((c) => (
                <div key={c.title} className="flex gap-3">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-display text-sm font-semibold text-foreground">
                      {c.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/70">
                      {c.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
