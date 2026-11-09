import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, FileCheck, Sparkles, Target } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { images } from "@/lib/images";
import { Reveal } from "@/components/ui/reveal";

/**
 * Interactive Diagnostic Section:
 * Rich visual assessment banner with background imagery, diagnostic scope breakdown,
 * and clear value proposition.
 */
export function DiagnosticSection() {
  return (
    <section className="relative overflow-hidden bg-primary-dark py-24 text-white">
      {/* Background Graphic Visual */}
      <div className="absolute inset-0">
        <Image
          src={images.techAbstract}
          alt="Technical Outbound Diagnostic Architecture"
          fill
          className="object-cover opacity-20"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/95 to-primary-dark/85" />
      </div>

      {/* Decorative Glow */}
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column Copy */}
          <div className="lg:col-span-7">
            <Reveal>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/15 px-3.5 py-1 text-xs font-bold text-accent">
                <Sparkles className="h-3.5 w-3.5" />
                Free Interactive Outbound Audit
              </span>

              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Not sure where your outbound pipeline is stalled?
              </h2>

              <p className="mt-4 text-lg leading-relaxed text-zinc-200">
                Take our 2-minute interactive growth diagnostic. We analyze your
                current sales motion, ideal customer targeting, and email
                deliverability to prescribe a deterministic next step — with zero
                vague advice.
              </p>

              <div className="mt-6 flex flex-wrap gap-4 text-xs text-zinc-300">
                <div className="flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900/60 px-3 py-1.5">
                  <Clock className="h-3.5 w-3.5 text-accent" />
                  <span>Takes less than 2 minutes</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900/60 px-3 py-1.5">
                  <FileCheck className="h-3.5 w-3.5 text-success" />
                  <span>Immediate tailored action plan</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900/60 px-3 py-1.5">
                  <Target className="h-3.5 w-3.5 text-amber-400" />
                  <span>No credit card or sales call required</span>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href={siteConfig.secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-7 py-4 text-base font-bold text-white shadow-xl shadow-accent/25 transition-all hover:bg-accent-hover hover:scale-102"
                >
                  {siteConfig.secondaryCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Diagnostic Scope Card */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-zinc-700/80 bg-zinc-900/80 p-7 shadow-2xl backdrop-blur">
                <h3 className="font-display text-base font-bold uppercase tracking-wider text-accent">
                  What This Audit Evaluates:
                </h3>

                <ul className="mt-5 flex flex-col gap-3.5 text-sm text-zinc-200">
                  <li className="flex items-start gap-3 rounded-xl border border-zinc-800 bg-primary-dark/60 p-3.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div>
                      <p className="font-bold text-white text-xs">ICP Clarity &amp; Sizing</p>
                      <p className="text-[11px] text-zinc-400">Whether your targeting is narrow enough to win high reply rates.</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3 rounded-xl border border-zinc-800 bg-primary-dark/60 p-3.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div>
                      <p className="font-bold text-white text-xs">Domain Health &amp; Deliverability</p>
                      <p className="text-[11px] text-zinc-400">DNS record integrity (SPF, DKIM, DMARC) and mailbox safety.</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3 rounded-xl border border-zinc-800 bg-primary-dark/60 p-3.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div>
                      <p className="font-bold text-white text-xs">Offer Resonance &amp; Copy Friction</p>
                      <p className="text-[11px] text-zinc-400">Whether messaging addresses economic triggers or reads like cold spam.</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3 rounded-xl border border-zinc-800 bg-primary-dark/60 p-3.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div>
                      <p className="font-bold text-white text-xs">Outbound Unit Economics</p>
                      <p className="text-[11px] text-zinc-400">Estimated cost-per-lead vs internal SDR hiring ROI.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
