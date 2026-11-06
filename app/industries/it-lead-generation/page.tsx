import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";

export const metadata: Metadata = {
  title: "IT & Software Company Lead Generation",
  description:
    "B2B lead generation for IT and software development companies. Prospect research, decision-maker identification, and personalized outreach.",
  alternates: { canonical: "/industries/it-lead-generation" },
};

export default function Page() {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-1 text-sm text-foreground/60">
            <li><Link href="/" className="hover:text-foreground">Home</Link></li>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <li><Link href="/industries" className="hover:text-foreground">Industries</Link></li>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <li aria-current="page" className="text-foreground">IT & Software Lead Generation</li>
          </ol>
        </nav>

        <Reveal>
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            IT & Software Company Lead Generation
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            IT and software companies sell into complex, technical buying
            environments. We help you find and reach the accounts and
            decision-makers that matter.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <ul className="mt-8 flex flex-col gap-3">
            {[
              "Account research for IT and software buyers",
              "Decision-maker and technical champion identification",
              "Verified business contact data",
              "Personalized outreach referencing their stack",
              "Compliance-aware cold email campaigns",
              "Honest reporting and next-step recommendations",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-lg border border-border-light bg-surface-light p-4 dark:border-border-dark dark:bg-surface-dark">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <span className="text-foreground/80">{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10"><CtaButtons align="left" /></div>
        </Reveal>
      </div>
    </div>
  );
}
