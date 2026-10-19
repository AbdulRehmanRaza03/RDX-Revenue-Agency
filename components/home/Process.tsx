import { processSteps } from "@/lib/content";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

/**
 * Outreach process & deliverables (Section 8.1.3).
 * 4-step process: Research → Verify → Personalize → Monitor/Report.
 * Cards have a subtle hover lift + accent border (Phase 1 polish).
 */
export function Process() {
  return (
    <section className="bg-surface-light py-20 dark:bg-surface-dark">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
              How we work
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground/70">
              A clear four-step process that replaces guesswork with a
              verifiable outbound motion.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08}>
              <div className="group relative h-full rounded-xl border border-border-light bg-background p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-md dark:border-border-dark">
                <span className="font-mono text-sm font-semibold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {step.description}
                </p>
                <ul className="mt-4 flex flex-col gap-2">
                  {step.deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2 text-sm text-foreground/80"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
