import Image from "next/image";
import { CtaButtons } from "@/components/ui/cta-buttons";
import { Reveal } from "@/components/ui/reveal";
import { images } from "@/lib/images";
import { CheckCircle, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

/**
 * Final Conversion CTA:
 * High-impact closing section with enterprise office background,
 * visual campaign metrics teaser, and reassuring risk-reversal guarantees.
 */
export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-primary-dark py-24 text-white">
      {/* Background Media */}
      <div className="absolute inset-0">
        <Image
          src={images.heroOffice}
          alt="RDX Modern Technology Office"
          fill
          className="object-cover opacity-25"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/95 to-primary-dark/80" />
      </div>

      {/* Aurora Ambient Lighting */}
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-accent/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Heading & Reassurance */}
          <div className="lg:col-span-7">
            <Reveal>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/15 px-3.5 py-1 text-xs font-bold text-accent">
                <Sparkles className="h-3.5 w-3.5" />
                Zero-Risk Proof of Concept
              </span>

              <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-white sm:text-5xl">
                Ready to build a predictable outbound revenue engine?
              </h2>

              <p className="mt-5 text-lg leading-relaxed text-zinc-200">
                Stop relying on unpredictable referrals or low-intent inbound ads.
                Let&apos;s map your addressable decision-makers and launch a
                disciplined, 30-day outbound pilot that deposits qualified sales
                meetings into your calendar.
              </p>

              <div className="mt-8">
                <CtaButtons size="lg" align="left" />
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-300">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-accent" />
                  <span>30-Day Pilot First</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>No Long-Term Contracts</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-amber-400" />
                  <span>7-Day Rapid Onboarding</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Visual Campaign Pipeline Proof Card */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-zinc-700/80 bg-zinc-900/85 p-7 shadow-2xl backdrop-blur">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-wider text-white">
                      Live Pilot Architecture
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-accent">
                    Dedicated Infrastructure
                  </span>
                </div>

                <div className="mt-5 flex flex-col gap-3">
                  <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-primary-dark/80 p-3.5">
                    <span className="text-xs text-zinc-300">Verified Target Decision-Makers</span>
                    <span className="font-display text-sm font-bold text-white">1,200+</span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-primary-dark/80 p-3.5">
                    <span className="text-xs text-zinc-300">Inbox Deliverability Rate</span>
                    <span className="font-display text-sm font-bold text-success">98.4%</span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-primary-dark/80 p-3.5">
                    <span className="text-xs text-zinc-300">Average Discovery Meetings / Cohort</span>
                    <span className="font-display text-sm font-bold text-accent">14 – 34 Calls</span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-primary-dark/80 p-3.5">
                    <span className="text-xs text-zinc-300">Primary Domain Safety</span>
                    <span className="font-display text-sm font-bold text-white">100% Guaranteed</span>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-accent/20 bg-accent/10 p-4 text-xs text-zinc-300">
                  <p>
                    <strong className="text-white">Founder Guarantee:</strong> We do not ask for 6-month retainers up front. We prove the targeting and reply rates in a focused pilot first.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
