import { metrics } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { BarChart3, Inbox, MessagesSquare, UserCheck } from "lucide-react";

const metricIcons = [Inbox, MessagesSquare, UserCheck, BarChart3];

/**
 * "What we measure" — honest metrics framework (Phase 2).
 *
 * Shows only REAL values when populated. Metrics without a real number render
 * an honest label ("Tracked per campaign") instead of a fabricated figure —
 * per the master documentation (Section 3/4: no unsupported metrics).
 *
 * To add a real number, set `value` in lib/content.ts (metrics array).
 */
export function Metrics() {
  return (
    <section className="bg-primary-dark py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              What we measure
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-zinc-300">
              We report on the metrics that matter — honestly, and only with
              real numbers from your campaign.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, i) => {
            const Icon = metricIcons[i] ?? BarChart3;
            return (
              <Reveal key={metric.key} delay={i * 0.06}>
                <div className="h-full rounded-xl border border-zinc-700/60 bg-surface-dark p-6">
                  <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
                  <div className="mt-4 font-display text-3xl font-bold tracking-tight text-white">
                    {metric.value ? (
                      <span>
                        {metric.value}
                        <span className="text-accent">{metric.suffix}</span>
                      </span>
                    ) : (
                      <span className="text-base font-semibold text-zinc-300">
                        Tracked per campaign
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1 font-display text-base font-semibold text-white">
                    {metric.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {metric.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-8 text-xs leading-relaxed text-zinc-400">
            We never publish fabricated benchmarks. Figures shown are real,
            campaign-specific results shared transparently with our clients.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
