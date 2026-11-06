import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";

export const metadata: Metadata = {
  title: "SaaS Lead Generation Services",
  description:
    "SaaS lead generation built on a focused ICP, account research, and personalized outreach. Find qualified SaaS prospects at the right accounts.",
  alternates: { canonical: "/industries/saas-lead-generation" },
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
            <li aria-current="page" className="text-foreground">SaaS Lead Generation</li>
          </ol>
        </nav>

        <Reveal>
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            SaaS Lead Generation
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            SaaS companies need leads that actually fit — the right accounts,
            the right users, and the right decision-makers. We build that with
            a focused ICP and research-backed outreach.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <ul className="mt-8 flex flex-col gap-3">
            {[
              "Focused ICP definition for your SaaS product",
              "Account research by size, tech stack, and fit",
              "Decision-maker and champion identification",
              "Product-led signal qualification (trial/free-tier users)",
              "Personalized cold email outreach",
              "Honest reporting and iteration",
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
