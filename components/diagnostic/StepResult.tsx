"use client";

import * as React from "react";
import { CheckCircle2, Pencil, Copy, Check } from "lucide-react";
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
 * Deterministic recommendation derived from selections, copyable action plan, then the form.
 */
export function StepResult({
  challenges,
  recommendations,
  answers,
  onEditChallenges,
  onEditContext,
}: StepResultProps) {
  const [copied, setCopied] = React.useState(false);

  function handleCopyPlan() {
    const text = [
      "=== RDX Outbound Growth Roadmap ===",
      `Target Stage: ${answers.revenueStage}`,
      `Sales Motion: ${answers.salesMotion}`,
      "Key Recommendations:",
      ...recommendations.map((r, i) => `${i + 1}. ${r}`),
    ].join("\n");

    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-foreground">
            Your recommended outbound roadmap
          </h2>
          <p className="mt-1 text-sm text-foreground/70">
            Based on your answers, here are the actions most likely to move the needle.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCopyPlan}
          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-border-light bg-surface-light px-3 py-1.5 text-xs font-semibold text-foreground/80 transition-colors hover:border-accent hover:text-accent dark:border-border-dark dark:bg-surface-dark"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-success" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy Action Plan
            </>
          )}
        </button>
      </div>

      {/* Selected challenges summary (edit-able) */}
      <div className="mt-5 flex items-start justify-between gap-3 rounded-lg border border-border-light bg-surface-light p-3 dark:border-border-dark dark:bg-surface-dark">
        <p className="text-sm text-foreground/80">
          Selected challenges:{" "}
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
            className="flex items-start gap-2.5 rounded-lg border border-border-light bg-background p-3.5 dark:border-border-dark"
          >
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-success"
              aria-hidden="true"
            />
            <span className="text-sm font-medium text-foreground">{rec}</span>
          </li>
        ))}
      </ul>

      {/* Company context summary (edit-able) */}
      <div className="mt-4 flex items-start justify-between gap-3 rounded-lg border border-border-light bg-surface-light p-3 dark:border-border-dark dark:bg-surface-dark">
        <p className="text-sm text-foreground/80">
          Company Stage: <span className="font-medium text-foreground">{answers.revenueStage}</span> ·{" "}
          Sales Motion: <span className="font-medium text-foreground">{answers.salesMotion}</span>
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
      <div className="mt-8 rounded-xl border border-accent/30 bg-accent/5 p-6">
        <h3 className="font-display text-base font-bold text-foreground">
          Receive Your Complete Tailored Outbound Plan &amp; Audit
        </h3>
        <p className="mt-1 text-sm text-foreground/75">
          Submit your work email below to receive this customized roadmap and review pilot delivery timelines with our team.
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
