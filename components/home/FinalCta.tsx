import { CtaButtons } from "@/components/ui/cta-buttons";
import { Reveal } from "@/components/ui/reveal";
import { ShieldCheck } from "lucide-react";

/**
 * Final CTA (Section 8.1.8).
 * The closing conversion moment before the footer.
 * Uses consistent reusable CTAs + honest reassurance.
 */
export function FinalCta() {
  return (
    <section className="bg-surface-light py-20 dark:bg-surface-dark">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <Reveal>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ready to build a predictable pipeline?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-foreground/70">
            Let us understand your goals and show you how a research-backed
            outbound process can work for your team.
          </p>

          <CtaButtons className="mt-8" size="lg" />

          <p className="mt-6 inline-flex items-center justify-center gap-2 text-sm text-foreground/60">
            <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
            Start with a focused pilot — no long-term commitment up front.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
