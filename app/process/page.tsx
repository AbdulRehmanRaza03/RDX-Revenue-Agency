import type { Metadata } from "next";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";
import { InteractiveProcess } from "@/components/home/InteractiveProcess";

export const metadata: Metadata = {
  title: "Our Process — How We Work",
  description:
    "RDX Revenue Agency's B2B lead generation process: Research, Verify, Personalize, and Monitor & Report. A disciplined, honest outbound motion.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <Reveal>
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Our Process
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            A clear four-step client journey that replaces guesswork with a
            verifiable outbound motion. Select each stage to learn more.
          </p>
        </Reveal>

        <div className="mt-10">
          <InteractiveProcess />
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12"><CtaButtons align="left" /></div>
        </Reveal>
      </div>
    </div>
  );
}
