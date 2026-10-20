import { processSteps } from "@/lib/content";
import {
  Search,
  ShieldCheck,
  Mail,
  BarChart3,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const iconMap: Record<string, LucideIcon> = {
  search: Search,
  check: ShieldCheck,
  mail: Mail,
  chart: BarChart3,
};

/**
 * "How we work" — vertical timeline (Phase 3).
 * A single cohesive process visualization with a connecting line, numbered
 * step markers, icons, and a scannable deliverable checklist.
 */
export function Pipeline() {
  return (
    <section className="bg-surface-light py-20 dark:bg-surface-dark">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              How we work
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground/70">
              A clear four-step process that replaces guesswork with a
              verifiable outbound motion.
            </p>
          </div>
        </Reveal>

        {/* Vertical timeline */}
        <div className="relative mt-12">
          {/* Connecting line */}
          <div
            aria-hidden="true"
            className="absolute left-6 top-2 bottom-2 w-px bg-border-light dark:bg-border-dark sm:left-7"
          />

          <ol className="flex flex-col gap-8">
            {processSteps.map((step, i) => {
              const Icon = iconMap[step.icon] ?? Search;
              return (
                <Reveal key={step.title} delay={i * 0.06}>
                  <li className="relative flex gap-5 sm:gap-6">
                    {/* Numbered marker */}
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-surface-light font-display text-sm font-bold text-accent dark:bg-surface-dark sm:h-14 sm:w-14">
                      {String(i + 1).padStart(2, "0")}
                    </div>

                    {/* Content card */}
                    <div className="flex-1 rounded-xl border border-border-light bg-background p-5 transition-all duration-200 hover:border-accent/40 hover:shadow-md dark:border-border-dark sm:p-6">
                      <div className="flex items-center gap-3">
                        <Icon
                          className="h-5 w-5 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <h3 className="font-display text-lg font-semibold text-foreground">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                        {step.description}
                      </p>
                      <ul className="mt-4 flex flex-col gap-2 sm:grid sm:grid-cols-3 sm:gap-3">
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
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
