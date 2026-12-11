import type { Metadata } from "next";
import { DiagnosticQuiz } from "@/components/diagnostic/DiagnosticQuiz";

export const metadata: Metadata = {
  title: "Free B2B Outbound Growth Diagnostic | RDX Revenue Agency",
  description:
    "Take a free 2-minute outbound growth diagnostic. Find out where your B2B pipeline is stalled and get a clear, actionable next step.",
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
          will point you to the most relevant next step — a clear, honest
          recommendation based on your answers.
        </p>

        <div className="mt-10">
          <DiagnosticQuiz />
        </div>
      </section>
    </div>
  );
}
