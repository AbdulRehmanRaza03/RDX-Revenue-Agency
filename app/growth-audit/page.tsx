import type { Metadata } from "next";
import { DiagnosticQuiz } from "@/components/diagnostic/DiagnosticQuiz";

export const metadata: Metadata = {
  title: "Growth Diagnostic",
  description:
    "A short, honest diagnostic to identify where your outbound pipeline is stalled and what to focus on next.",
  alternates: { canonical: "/growth-audit" },
};

export default function GrowthAuditPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Growth Diagnostic
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-foreground/70">
          Answer a few short questions about your outbound challenges and we
          will point you to the most relevant next step. A real, deterministic
          recommendation based on your answers — no vague results.
        </p>

        <div className="mt-10">
          <DiagnosticQuiz />
        </div>
      </section>
    </div>
  );
}
