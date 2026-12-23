import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies, stats } from "@/lib/social-proof";
import { PhotoHero } from "@/components/sections/blocks";
import { photos } from "@/lib/photos";
import { CtaButtons } from "@/components/ui/cta-buttons";

const published = caseStudies.filter((cs) => cs.approved && cs.nameUseConsent);

export const metadata: Metadata = {
  title: "B2B Lead Generation Case Studies",
  description:
    "How RDX Revenue Agency helps software, SaaS and IT companies in the US and UK find the right prospects, reach decision-makers and build structured outbound.",
  alternates: { canonical: "/case-studies" },
  robots: published.length > 0 ? { index: true, follow: true } : { index: false, follow: true },
};

export default function CaseStudiesPage() {
  const figures = stats.filter((s) => s.approved).slice(0, 3);

  return (
    <div className="bg-background">
      <PhotoHero
        crumbs={[{ label: "Case studies" }]}
        eyebrow="Case studies"
        title="How we build pipeline for B2B companies."
        lead="The challenge, what we did phase by phase, and what changed for the client — told in full, with client details anonymized by agreement."
        image={photos.softwareTeam}
        imageAlt="A software team working on a client project"
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {published.length > 0 ? (
          <ul className="space-y-8">
            {published.map((cs) => (
              <li key={cs.slug}>
                <Link
                  href={`/case-studies/${cs.slug}`}
                  className="group grid overflow-hidden rounded-2xl border border-border-light bg-white transition-shadow hover:shadow-[0_30px_60px_-30px_rgb(8_11_17/0.3)] lg:grid-cols-12"
                >
                  <div className="relative min-h-64 bg-ink lg:col-span-5">
                    {cs.image && (
                      <Image
                        src={cs.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        className="object-cover object-right transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-6 text-white">
                      <p className="text-[13px] text-white/70">{cs.markets?.join(" & ")}</p>
                      <p className="mt-1 font-display text-2xl font-extrabold tracking-tight">{cs.industry}</p>
                    </div>
                  </div>
                  <div className="flex flex-col p-8 lg:col-span-7 lg:p-10">
                    <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-3xl">
                      {cs.title.charAt(0).toUpperCase() + cs.title.slice(1)}
                    </h2>
                    <p className="mt-4 text-[16px] leading-relaxed text-foreground/70">{cs.summary}</p>
                    {cs.services && (
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {cs.services.slice(0, 5).map((s) => (
                          <li key={s} className="rounded-full bg-surface-light px-3 py-1 text-[13px] text-foreground/70">{s}</li>
                        ))}
                      </ul>
                    )}
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-8 font-semibold text-accent">
                      Read the case study
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-lg text-foreground/65">New case studies are being prepared.</p>
        )}

        {figures.length > 0 && (
          <div className="mt-16 grid gap-6 rounded-2xl bg-ink p-8 text-white sm:grid-cols-3 sm:p-10">
            {figures.map((f) => (
              <div key={f.label}>
                <p className="font-display text-4xl font-extrabold tracking-tight" style={{ fontStretch: "116%" }}>
                  {f.value}
                  <span className="text-accent">{f.suffix}</span>
                </p>
                <p className="mt-1.5 text-[15px] text-white/65">{f.label} across all clients</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-border-light pt-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
              Your company could be the next case study.
            </h2>
            <p className="mt-2 text-lg text-foreground/65">Start with a free 30-minute strategy call.</p>
          </div>
          <CtaButtons align="left" />
        </div>
      </section>
    </div>
  );
}
