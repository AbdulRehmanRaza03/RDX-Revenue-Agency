"use client";

import * as React from "react";
import { ChevronLeft, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  challenges,
  getRecommendations,
  revenueStages,
  salesMotions,
  MAX_CHALLENGES,
  MIN_CHALLENGES,
  type ChallengeId,
} from "@/lib/diagnosticData";
import { StepChallenges } from "./StepChallenges";
import { StepContext } from "./StepContext";
import { StepResult } from "./StepResult";

type Step = 1 | 2 | 3;

interface Answers {
  challenges: ChallengeId[];
  revenueStage: string;
  salesMotion: string;
}

/**
 * Interactive diagnostic state machine (Section 8.8).
 * 3 steps: challenges → context → recommendation + lead capture.
 * Back/next/restart/edit supported (DIAG-005).
 */
export function DiagnosticQuiz() {
  const [step, setStep] = React.useState<Step>(1);
  const [answers, setAnswers] = React.useState<Answers>({
    challenges: [],
    revenueStage: "",
    salesMotion: "",
  });

  const recommendations = React.useMemo(
    () => getRecommendations(answers.challenges),
    [answers.challenges]
  );

  function canAdvance() {
    if (step === 1) {
      return (
        answers.challenges.length >= MIN_CHALLENGES &&
        answers.challenges.length <= MAX_CHALLENGES
      );
    }
    if (step === 2) {
      return Boolean(answers.revenueStage && answers.salesMotion);
    }
    return true;
  }

  function handleNext() {
    if (!canAdvance()) return;
    setStep((s) => Math.min(s + 1, 3) as Step);
  }

  function handleBack() {
    setStep((s) => Math.max(s - 1, 1) as Step);
  }

  function handleRestart() {
    setAnswers({ challenges: [], revenueStage: "", salesMotion: "" });
    setStep(1);
  }

  function handleEditChallenges() {
    setStep(1);
  }

  function handleEditContext() {
    setStep(2);
  }

  return (
    <div className="w-full">
      {/* Progress indicator (DIAG-006) */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-foreground">
            Step {step} of 3
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/70 hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Restart
          </button>
        </div>
        <div
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-light dark:bg-surface-dark"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={3}
          aria-valuenow={step}
          aria-label={`Step ${step} of 3`}
        >
          <div
            className="h-full rounded-full bg-accent transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* Step panels */}
      {step === 1 && (
        <StepChallenges
          selected={answers.challenges}
          onToggle={(id) =>
            setAnswers((prev) => {
              const isSelected = prev.challenges.includes(id);
              if (isSelected) {
                return {
                  ...prev,
                  challenges: prev.challenges.filter((c) => c !== id),
                };
              }
              if (prev.challenges.length >= MAX_CHALLENGES) return prev;
              return { ...prev, challenges: [...prev.challenges, id] };
            })
          }
        />
      )}

      {step === 2 && (
        <StepContext
          revenueStages={revenueStages}
          salesMotions={salesMotions}
          revenueStage={answers.revenueStage}
          salesMotion={answers.salesMotion}
          onRevenueStage={(v) => setAnswers((p) => ({ ...p, revenueStage: v }))}
          onSalesMotion={(v) => setAnswers((p) => ({ ...p, salesMotion: v }))}
        />
      )}

      {step === 3 && (
        <StepResult
          challenges={challenges}
          recommendations={recommendations}
          answers={answers}
          onEditChallenges={handleEditChallenges}
          onEditContext={handleEditContext}
        />
      )}

      {/* Navigation (DIAG-005) */}
      <div className="mt-8 flex items-center justify-between">
        {step > 1 ? (
          <Button
            type="button"
            variant="ghost"
            onClick={handleBack}
            className="inline-flex items-center gap-1.5"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </Button>
        ) : (
          <span />
        )}

        {step < 3 && (
          <Button
            type="button"
            onClick={handleNext}
            disabled={!canAdvance()}
          >
            {step === 1 ? "Next" : "See my recommendation"}
          </Button>
        )}
      </div>
    </div>
  );
}
