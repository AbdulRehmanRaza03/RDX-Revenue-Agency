import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";

export const metadata: Metadata = {
  title: "Our Process — How We Work",
  description:
    "RDX Revenue Agency's B2B lead generation process: Research, Verify, Personalize, and Monitor & Report. A disciplined, honest outbound motion.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <Reveal>
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Our Process
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            A clear four-step process that replaces guesswork with a verifiable
            outbound motion.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-col gap-6">
          {siteConfig.processSteps.map((step, i) => (
            <Reveal key={step.num} delay={i * 0.06}>
              <div className="rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent font-mono text-sm font-bold text-accent">
                    {step.num}
                  </span>
                  <h2 className="font-display text-lg font-semibold text-foreground">
                    {step.title}
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-12"><CtaButtons align="left" /></div>
        </Reveal>
      </div>
    </div>
  );
}
