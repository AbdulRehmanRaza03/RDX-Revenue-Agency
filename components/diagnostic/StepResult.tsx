"use client";

import { CheckCircle2, Pencil } from "lucide-react";
import type { Challenge, ChallengeId } from "@/lib/diagnosticData";
import { LeadCaptureForm } from "./LeadCaptureForm";

interface StepResultProps {
  challenges: readonly Challenge[];
  recommendations: string[];
  answers: { challenges: ChallengeId[]; revenueStage: string; salesMotion: string };
  onEditChallenges: () => void;
  onEditContext: () => void;
}

/**
 * Step 3 — Recommendation + lead capture (Section 8.8).
 * Deterministic recommendation derived from selections, then the form.
 */
export function StepResult({
  challenges,
  recommendations,
  answers,
  onEditChallenges,
  onEditContext,
}: StepResultProps) {
  return (
    <div>
      <h2 className="font-display text-xl font-semibold text-foreground">
        Your recommended next steps
      </h2>
      <p className="mt-2 text-sm text-foreground/70">
        Based on the challenges you selected, here is where we would focus.
      </p>

      {/* Selected challenges summary (edit-able) */}
      <div className="mt-5 flex items-start justify-between gap-3 rounded-lg border border-border-light bg-surface-light p-3 dark:border-border-dark dark:bg-surface-dark">
        <p className="text-sm text-foreground/80">
          Selected:{" "}
          <span className="font-medium text-foreground">
            {answers.challenges.map((id) => challenges.find((c) => c.id === id)?.label).join(", ")}
          </span>
        </p>
        <button
          type="button"
          onClick={onEditChallenges}
          className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          Edit
        </button>
      </div>

      {/* Recommendations */}
      <ul className="mt-4 flex flex-col gap-2">
        {recommendations.map((rec) => (
          <li
            key={rec}
            className="flex items-start gap-2 rounded-lg border border-border-light bg-background p-3 dark:border-border-dark"
          >
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-success"
              aria-hidden="true"
            />
            <span className="text-sm text-foreground">{rec}</span>
          </li>
        ))}
      </ul>

      {/* Company context summary (edit-able) */}
      <div className="mt-4 flex items-start justify-between gap-3 rounded-lg border border-border-light bg-surface-light p-3 dark:border-border-dark dark:bg-surface-dark">
        <p className="text-sm text-foreground/80">
          Stage: <span className="font-medium text-foreground">{answers.revenueStage}</span> ·{" "}
          Motion: <span className="font-medium text-foreground">{answers.salesMotion}</span>
        </p>
        <button
          type="button"
          onClick={onEditContext}
          className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          Edit
        </button>
      </div>

      {/* Lead capture */}
      <div className="mt-8 rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
        <h3 className="font-display text-base font-semibold text-foreground">
          Get your personalized plan
        </h3>
        <p className="mt-1 text-sm text-foreground/70">
          Leave your details and we will send your results and follow up.
        </p>
        <div className="mt-4">
          <LeadCaptureForm
            selectedChallenges={answers.challenges}
            recommendations={recommendations}
            revenueStage={answers.revenueStage}
            salesMotion={answers.salesMotion}
          />
        </div>
      </div>
    </div>
  );
}
