"use client";

import * as React from "react";
import {
  Search,
  ShieldCheck,
  Mail,
  BarChart3,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { processSteps } from "@/lib/content";

const iconMap: Record<string, LucideIcon> = {
  search: Search,
  check: ShieldCheck,
  mail: Mail,
  chart: BarChart3,
};

/**
 * "Our Process" — interactive client-journey pipeline.
 * Numbered stages with an animated progress line, active-stage highlighting,
 * and click/select to view stage details.
 */
export function InteractiveProcess() {
  const [active, setActive] = React.useState(0);
  const step = processSteps[active];
  const Icon = iconMap[step.icon] ?? Search;

  return (
    <div>
      {/* Progress line + stage buttons */}
      <div className="relative">
        {/* Animated progress line */}
        <div className="absolute left-0 top-5.5 h-0.5 w-full bg-border-light dark:bg-border-dark">
          <div
            className="h-full bg-accent transition-all duration-500"
            style={{ width: `${(active / (processSteps.length - 1)) * 100}%` }}
          />
        </div>

        <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-4">
          {processSteps.map((s, i) => {
            const SIcon = iconMap[s.icon] ?? Search;
            const isActive = i === active;
            return (
              <button
                key={s.title}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={isActive}
                className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-all ${
                  isActive
                    ? "border-accent bg-accent/5 shadow-sm"
                    : "border-border-light bg-background hover:border-accent/40 dark:border-border-dark"
                }`}
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full border-2 ${
                    isActive
                      ? "border-accent bg-accent text-white"
                      : "border-border-light bg-surface-light text-accent dark:border-border-dark dark:bg-surface-dark"
                  }`}
                >
                  <SIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-semibold text-foreground/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-xs font-semibold text-foreground">
                  {s.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active stage detail */}
      <div className="mt-8 rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
        <div className="flex items-center gap-3">
          <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
          <h3 className="font-display text-lg font-semibold text-foreground">
            {step.title}
          </h3>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-foreground/70">
          {step.description}
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-3">
          {step.deliverables.map((d) => (
            <li key={d} className="flex items-start gap-2 text-sm text-foreground/80">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              {d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
