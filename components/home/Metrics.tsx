import Image from "next/image";
import { metrics } from "@/lib/content";
import { images } from "@/lib/images";
import { Reveal } from "@/components/ui/reveal";
import { BarChart3, Inbox, MessagesSquare, UserCheck, ShieldCheck } from "lucide-react";

const metricIcons = [Inbox, MessagesSquare, UserCheck, BarChart3];

/**
 * "What We Measure" — Transparent Campaign Analytics.
 * Rich data-dashboard background visual with high-contrast metric cards.
 */
export function Metrics() {
  return (
    <section className="relative overflow-hidden bg-primary-dark py-24 text-white">
      {/* Background Analytics Image */}
      <div className="absolute inset-0">
        <Image
          src={images.dataDashboard}
          alt="B2B Campaign Performance Dashboard"
          fill
          className="object-cover opacity-25"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-b from-primary-dark/95 via-primary-dark/85 to-primary-dark/95" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-accent">
                <ShieldCheck className="h-3.5 w-3.5" />
                Transparent Executive KPI Tracking
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                What we measure in your outbound engine
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-zinc-300">
                We reject vanity open-rate tracking. Every report breaks down
                real inbox placement, verified reply sentiment, and qualified sales
                conversations.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-4 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Honest Reporting Standard
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Real numbers tracked per campaign — no inflated or vanity metrics.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, i) => {
            const Icon = metricIcons[i] ?? BarChart3;
            return (
              <Reveal key={metric.key} delay={i * 0.06}>
                <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-zinc-700/60 bg-surface-dark/90 p-6 shadow-xl backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-accent/10">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/20 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-semibold text-zinc-400">
                        Target Metric
                      </span>
                    </div>

                    <div className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white">
                      {metric.value ? (
                        <span>
                          {metric.value}
                          <span className="text-accent">{metric.suffix}</span>
                        </span>
                      ) : (
                        <span className="text-lg font-bold text-accent">
                          Tracked per campaign
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-base font-bold text-white">
                      {metric.label}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                      {metric.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-zinc-800 pt-3">
                    <span className="text-[10px] font-medium uppercase tracking-wider text-accent">
                      Reported weekly per campaign
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
