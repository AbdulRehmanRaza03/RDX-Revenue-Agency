import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

/**
 * Final CTA (Section 8.1.8).
 * The closing conversion moment before the footer.
 */
export function FinalCta() {
  return (
    <section className="bg-surface-light py-20 dark:bg-surface-dark">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Ready to build a predictable pipeline?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-foreground/70">
          Let us understand your goals and show you how a research-backed
          outbound process can work for your team.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href={siteConfig.primaryCta.href}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            {siteConfig.primaryCta.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href={siteConfig.secondaryCta.href}
            className="inline-flex items-center justify-center rounded-lg border border-border-light bg-background px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-surface-light dark:border-border-dark dark:hover:bg-primary-dark"
          >
            {siteConfig.secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
