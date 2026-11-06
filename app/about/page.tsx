import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { images } from "@/lib/images";
import { founder } from "@/lib/founder";

export const metadata: Metadata = {
  title: "About",
  description:
    "An honest introduction to RDX Revenue Agency: how we work, what we value, and the disciplined outbound process behind our services.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          About {siteConfig.brandName}
        </h1>

        <div className="mt-8 overflow-hidden rounded-xl border border-border-light dark:border-border-dark">
          <Image
            src={images.meeting}
            alt="Business team in a working meeting"
            width={1600}
            height={900}
            className="h-auto w-full object-cover"
          />
        </div>

        <div className="mt-8 flex flex-col gap-8 text-base leading-relaxed text-foreground/80">
          <p>
            {siteConfig.brandName} ({siteConfig.brandFullForm}) is a B2B cold
            email lead generation and outbound agency. Our goal is simple: help
            B2B teams build a predictable outbound pipeline by replacing
            guesswork with a disciplined, verifiable process.
          </p>

          <div>
            <h2 className="font-display text-xl font-semibold text-foreground">
              How we work
            </h2>
            <p className="mt-3">
              We research first. We define the ideal customer profile, map the
              right accounts and decision-makers, verify contact data, and
              build a personalized, compliant cold email campaign. Then we
              monitor results and report honestly — so you always know what is
              happening and what to do next.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-foreground">
              What we value
            </h2>
            <ul className="mt-3 flex flex-col gap-2">
              {[
                "Honesty — we do not fabricate metrics, case studies, or claims.",
                "Discipline — a clear, repeatable process over guesswork.",
                "Clarity — plain language and honest reporting.",
                "Respect — for your time, your data, and your buyers.",
              ].map((value) => (
                <li key={value} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {value}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-foreground">
              What we do not do
            </h2>
            <p className="mt-3">
              We do not position ourselves as a large enterprise consultancy,
              and we do not claim capabilities we have not demonstrated. We
              focus on the services we can genuinely deliver and report on
              honestly.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Link
            href={siteConfig.primaryCta.href}
            className="rounded-lg bg-accent px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            {siteConfig.primaryCta.label}
          </Link>
          <Link
            href={siteConfig.secondaryCta.href}
            className="rounded-lg border border-border-light px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-surface-light dark:border-border-dark dark:hover:bg-surface-dark"
          >
            {siteConfig.secondaryCta.label}
          </Link>
        </div>

        {/* Founder / E-E-A-T */}
        <div className="mt-16 rounded-2xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Meet the founder
          </h2>
          <p className="mt-3 text-base leading-relaxed text-foreground/80">
            {founder.name}, {founder.title} of {siteConfig.brandName}.{" "}
            {founder.bio[0]}
          </p>
          <Link
            href="/founder"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover"
          >
            Read the founder profile
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
