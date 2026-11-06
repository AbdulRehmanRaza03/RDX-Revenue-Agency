import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

/**
 * Interactive diagnostic CTA (Section 8.1.5).
 * Clean dark navy background with subtle blue aurora (no green, no distracting
 * video). Sufficient text contrast maintained.
 */
export function DiagnosticSection() {
  return (
    <section className="relative overflow-hidden bg-primary-dark py-20 text-white">
      {/* Subtle blue accent glow — no green */}
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Not sure where to start?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-zinc-100">
          Run our short growth diagnostic. Answer a few questions and get a
          deterministic recommendation based on your specific outbound
          challenges — no vague results.
        </p>
        <div className="mt-8">
          <Link
            href={siteConfig.secondaryCta.href}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            {siteConfig.secondaryCta.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
