import Link from "next/link";
import { ArrowRight, LineChart, MailCheck, Target } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { heroVideo, dataVideo } from "@/lib/images";

/**
 * Hero (Section 8.1.1).
 * Brand, tagline, value prop, CTAs, and a clearly-labelled illustrative demo
 * panel. Uses a real background video with an image poster fallback and a
 * dark overlay for readability.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary-dark py-20 sm:py-28">
      {/* Real background video (image poster as fallback) + subtle dark overlay */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster={heroVideo.poster}
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
      >
        {heroVideo.sources.map((source) => (
          <source key={source.src} src={source.src} type={source.type} />
        ))}
      </video>
      {/* Lighter overlay so the video stays clearly visible while text stays readable */}
      <div className="absolute inset-0 bg-linear-to-br from-primary-dark/90 via-primary-dark/60 to-surface-dark/40" />

      {/* Subtle animated accent glow (premium, not excessive) */}
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        {/* Copy */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-600 bg-zinc-900/60 px-3 py-1 text-xs font-medium text-zinc-100">
            B2B outbound & cold email lead generation
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            {siteConfig.tagline}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-100">
            We help B2B teams build a predictable outbound pipeline with
            research-backed, personalized outreach and honest reporting — no
            guesswork, no inflated claims.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={siteConfig.primaryCta.href}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              {siteConfig.primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={siteConfig.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-lg border border-zinc-500 bg-zinc-900/40 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-zinc-800/60"
            >
              {siteConfig.secondaryCta.label}
            </Link>
          </div>
        </div>

        {/* Illustrative demo panel */}
        <div className="relative overflow-hidden rounded-xl border border-zinc-700/60 bg-zinc-900/70 p-6 backdrop-blur">
          {/* Data/leads flowing video inside the sample panel */}
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={dataVideo.poster}
            className="absolute inset-0 h-full w-full object-cover opacity-25"
            aria-hidden="true"
          >
            {dataVideo.sources.map((source) => (
              <source key={source.src} src={source.src} type={source.type} />
            ))}
          </video>

          <div className="relative">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-sm font-semibold text-white">
              Sample outbound overview
            </h2>
            <span className="rounded-full border border-zinc-600 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-zinc-200">
              Illustrative — not real data
            </span>
          </div>
          <div className="flex flex-col gap-3">
            {[
              {
                icon: Target,
                label: "Target accounts",
                value: "Defined ICP & list",
              },
              {
                icon: MailCheck,
                label: "Verified contacts",
                value: "Clean, deliverable list",
              },
              {
                icon: LineChart,
                label: "Reporting",
                value: "Honest, clear metrics",
              },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center gap-3 rounded-lg border border-zinc-700/60 bg-primary-dark/60 p-3"
              >
                <row.icon
                  className="h-5 w-5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-xs text-zinc-300">{row.label}</p>
                  <p className="truncate text-sm font-medium text-white">
                    {row.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-zinc-300">
            This panel shows the shape of our reporting. Real numbers are only
            shared with clients.
          </p>
          </div>
        </div>
      </div>
    </section>
  );
}
