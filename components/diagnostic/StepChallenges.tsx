"use client";

import { cn } from "@/lib/utils";
import { challenges, MIN_CHALLENGES, type ChallengeId } from "@/lib/diagnosticData";

interface StepChallengesProps {
  selected: ChallengeId[];
  onToggle: (id: ChallengeId) => void;
}

/**
 * Step 1 — Challenge selection (Section 8.8).
 * Choose 1–3 challenges from 8 cards. Selection limit enforced (DIAG-001).
 */
export function StepChallenges({ selected, onToggle }: StepChallengesProps) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-foreground">
        Which outbound challenges are you facing?
      </h2>
      <p className="mt-2 text-[16px] text-foreground/70">
        Select {MIN_CHALLENGES}–3 that best describe your situation.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {challenges.map((challenge) => {
          const isSelected = selected.includes(challenge.id);
          const isDisabled =
            !isSelected && selected.length >= 3;
          return (
            <button
              key={challenge.id}
              type="button"
              onClick={() => onToggle(challenge.id)}
              aria-pressed={isSelected}
              disabled={isDisabled}
              className={cn(
                "rounded-xl border p-4 text-left transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                isSelected
                  ? "border-accent bg-accent/10"
                  : "border-border-light bg-surface-light hover:border-accent/40 dark:border-border-dark dark:bg-surface-dark",
                isDisabled && "cursor-not-allowed opacity-50"
              )}
            >
              <p className="font-display text-[17px] font-semibold text-foreground">
                {challenge.label}
              </p>
              <p className="mt-1 text-[15px] text-foreground/70">
                {challenge.description}
              </p>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-foreground/60">
        Selected: {selected.length} / 3
      </p>
    </div>
  );
}
