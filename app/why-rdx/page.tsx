import type { Metadata } from "next";
import { whyChooseRdX } from "@/lib/social-proof";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";

export const metadata: Metadata = {
  title: "Why RDX Revenue Agency",
  description:
    "Why choose RDX Revenue Agency for B2B lead generation. Research-first outreach, decision-maker precision, and honest reporting.",
  alternates: { canonical: "/why-rdx" },
};

export default function WhyRdxPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <Reveal>
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Why RDX Revenue Agency
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            We are not a generic marketing agency. We focus on one thing —
            research-driven B2B lead generation for technology and software
            businesses.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-col gap-6">
          {whyChooseRdX.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <div className="flex gap-4 rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 font-display text-lg font-bold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="font-display text-lg font-semibold text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12"><CtaButtons align="left" /></div>
        </Reveal>
      </section>
    </div>
  );
}
