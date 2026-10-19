import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { techVideo } from "@/lib/images";

/**
 * Interactive diagnostic (Section 8.1.5).
 * Prominent call-to-action linking to /growth-audit, with a real background
 * video and dark overlay for readable, premium presentation.
 */
export function DiagnosticSection() {
  return (
    <section className="relative overflow-hidden bg-primary-dark py-20 text-white">
      {/* Data/tech background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster={techVideo.poster}
        className="absolute inset-0 h-full w-full object-cover opacity-30"
        aria-hidden="true"
      >
        {techVideo.sources.map((source) => (
          <source key={source.src} src={source.src} type={source.type} />
        ))}
      </video>
      <div className="absolute inset-0 bg-linear-to-b from-primary-dark/90 via-primary-dark/70 to-surface-dark/70" />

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
