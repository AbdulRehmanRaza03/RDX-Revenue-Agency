import Link from "next/link";
import { ArrowRight, Check, LineChart, MailCheck, ShieldCheck, Target } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { heroVideo, dataVideo } from "@/lib/images";

/**
 * Hero (Section 8.1.1).
 * High-converting, trustworthy hero with optimized background video,
 * verified trust signals, direct CTAs, and a transparent outbound preview panel.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary-dark py-20 sm:py-28">
      {/* Background video (image poster as fallback) + subtle dark overlay */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster={heroVideo.poster}
        className="absolute inset-0 h-full w-full object-cover opacity-85"
        aria-hidden="true"
      >
        {heroVideo.sources.map((source) => (
          <source key={source.src} src={source.src} type={source.type} />
        ))}
      </video>

      {/* Balanced, transparent overlay so the video stays vibrant & clearly visible */}
      <div className="absolute inset-0 bg-linear-to-r from-primary-dark/85 via-primary-dark/55 to-primary-dark/35" />

      {/* Subtle animated accent glow */}
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        {/* Copy */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/80 px-3.5 py-1 text-xs font-semibold text-zinc-200">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            B2B Outbound &amp; Cold Email Lead Generation
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            B2B Lead Generation for SaaS &amp; IT Companies
          </h1>

          <p className="mt-3 text-sm font-medium uppercase tracking-wide text-accent">
            {siteConfig.tagline}
          </p>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-200">
            We help B2B SaaS and technology companies build a predictable outbound pipeline with research-backed prospect lists, personalized cold email outreach, and transparent reporting.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={siteConfig.primaryCta.href}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent-hover hover:shadow-accent/40"
            >
              {siteConfig.primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={siteConfig.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-lg border border-zinc-600 bg-zinc-900/60 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-zinc-800/80"
            >
              {siteConfig.secondaryCta.label}
            </Link>
          </div>

          {/* Trust Checkmarks */}
          <div className="mt-8 flex flex-wrap gap-y-2 gap-x-6 text-xs text-zinc-300">
            <div className="flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-success" />
              <span>Verified Decision-Makers</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-success" />
              <span>Deliverability-Focused Setup</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-success" />
              <span>30-Day Pilot First</span>
            </div>
          </div>

          {/* Positioning note (no invented social proof) */}
          <div className="mt-6 flex items-center gap-2 pt-4 border-t border-zinc-800/80">
            <ShieldCheck className="h-4 w-4 text-accent" />
            <p className="text-[11px] text-zinc-300">
              Research-first B2B outbound for SaaS &amp; technology companies
            </p>
          </div>
        </div>

        {/* Illustrative demo panel */}
        <div className="relative overflow-hidden rounded-xl border border-zinc-700/60 bg-zinc-900/80 p-6 shadow-2xl backdrop-blur">
          {/* Data/leads flowing video inside the sample panel */}
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={dataVideo.poster}
            className="absolute inset-0 h-full w-full object-cover opacity-20"
            aria-hidden="true"
          >
            {dataVideo.sources.map((source) => (
              <source key={source.src} src={source.src} type={source.type} />
            ))}
          </video>

          <div className="relative">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-white">
                How a campaign moves from list to meeting
              </h2>
              <span className="rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-accent">
                VERIFIED WORKFLOW
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {[
                {
                  icon: Target,
                  label: "ICP & Target Accounts",
                  value: "Define your ideal profile and target list",
                },
                {
                  icon: MailCheck,
                  label: "Verified Contacts",
                  value: "Multi-step SMTP & MX validated lists",
                },
                {
                  icon: LineChart,
                  label: "Deliverability & Reporting",
                  value: "Dedicated DNS warm-up & real-time tracking",
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center gap-3 rounded-lg border border-zinc-700/60 bg-primary-dark/80 p-3 transition-colors hover:border-accent/40"
                >
                  <row.icon
                    className="h-5 w-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-400">{row.label}</p>
                    <p className="truncate text-sm font-medium text-white">
                      {row.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-zinc-400">
              We send from separate domains and verify every address by hand, so your main domain and reputation stay clean.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
