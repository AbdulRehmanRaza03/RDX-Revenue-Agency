"use client";

import { cn } from "@/lib/utils";

interface StepContextProps {
  revenueStages: readonly { id: string; label: string }[];
  salesMotions: readonly { id: string; label: string }[];
  revenueStage: string;
  salesMotion: string;
  onRevenueStage: (v: string) => void;
  onSalesMotion: (v: string) => void;
}

/**
 * Step 2 — Company context (Section 8.8).
 * Two single-select questions (DIAG-002).
 */
export function StepContext({
  revenueStages,
  salesMotions,
  revenueStage,
  salesMotion,
  onRevenueStage,
  onSalesMotion,
}: StepContextProps) {
  return (
    <div>
      <h2 className="font-display text-xl font-semibold text-foreground">
        Tell us about your company
      </h2>

      <div className="mt-6 flex flex-col gap-6">
        {/* Revenue / pipeline stage */}
        <fieldset>
          <legend className="text-sm font-medium text-foreground">
            What is your current revenue or pipeline stage?
          </legend>
          <div className="mt-3 flex flex-col gap-2">
            {revenueStages.map((stage) => (
              <button
                key={stage.id}
                type="button"
                onClick={() => onRevenueStage(stage.id)}
                aria-pressed={revenueStage === stage.id}
                className={cn(
                  "rounded-lg border px-4 py-3 text-left text-sm transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  revenueStage === stage.id
                    ? "border-accent bg-accent/10 text-foreground"
                    : "border-border-light bg-surface-light text-foreground/80 hover:border-accent/40 dark:border-border-dark dark:bg-surface-dark"
                )}
              >
                {stage.label}
              </button>
            ))}
          </div>
        </fieldset>

        {/* Sales motion */}
        <fieldset>
          <legend className="text-sm font-medium text-foreground">
            What is your primary sales motion?
          </legend>
          <div className="mt-3 flex flex-col gap-2">
            {salesMotions.map((motion) => (
              <button
                key={motion.id}
                type="button"
                onClick={() => onSalesMotion(motion.id)}
                aria-pressed={salesMotion === motion.id}
                className={cn(
                  "rounded-lg border px-4 py-3 text-left text-sm transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  salesMotion === motion.id
                    ? "border-accent bg-accent/10 text-foreground"
                    : "border-border-light bg-surface-light text-foreground/80 hover:border-accent/40 dark:border-border-dark dark:bg-surface-dark"
                )}
              >
                {motion.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  );
}
