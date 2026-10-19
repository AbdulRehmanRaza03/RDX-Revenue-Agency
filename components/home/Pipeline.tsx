import { processSteps } from "@/lib/content";
import { ArrowRight, Database, MailCheck, Send, BarChart3 } from "lucide-react";

const pipelineIcons = [Database, MailCheck, Send, BarChart3];

/**
 * Outreach pipeline visualization.
 * Animated horizontal pipeline showing data flowing through the 4 stages
 * (Research → Verify → Personalize → Monitor/Report).
 * Uses CSS animation (no heavy video) for a fast, premium, "live" feel.
 */
export function Pipeline() {
  return (
    <section className="bg-surface-light py-20 dark:bg-surface-dark">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
            Your outbound pipeline, visualized
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            Data flows from research to verified outreach and honest reporting
            — a single, disciplined motion.
          </p>
        </div>

        {/* Pipeline track */}
        <div className="mt-12 relative overflow-hidden rounded-2xl border border-border-light bg-background p-6 dark:border-border-dark sm:p-8">
          {/* Flowing data line */}
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 bg-linear-to-r from-transparent via-accent/40 to-transparent"
          >
            <span className="animate-flow absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_2px_rgba(37,99,235,0.6)]" />
          </div>

          <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => {
              const Icon = pipelineIcons[i] ?? ArrowRight;
              return (
                <div key={step.title} className="relative text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-border-light bg-surface-light dark:border-border-dark dark:bg-surface-dark">
                    <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
                  </div>
                  <div className="animate-pulse-dot mx-auto mt-3 h-1.5 w-1.5 rounded-full bg-accent" />
                  <h3 className="mt-3 font-display text-base font-semibold text-foreground">
                    {String(i + 1).padStart(2, "0")}. {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
