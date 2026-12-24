import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { caseStudies } from "@/lib/social-proof";
import { photos } from "@/lib/photos";

const TEAM_PHOTO =
  photos.softwareTeam;

const highlights = [
  "A target list of 10–100 person tech companies in the US and UK",
  "Founders, CEOs and managing directors identified, with business emails",
  "Outreach written around each prospect's business, not a template",
  "A structured, repeatable outbound process for the sales team",
];

/** Featured case study on the homepage. Renders only a published study. */
export function CaseStudyTeaser() {
  const cs = caseStudies.find((c) => c.approved && c.nameUseConsent);
  if (!cs) return null;

  return (
    <section aria-labelledby="case-teaser-heading" className="bg-paper py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-white shadow-[0_40px_80px_-40px_rgb(8_11_17/0.45)]">
            <Image
              src={TEAM_PHOTO}
              alt="A software team working together at a computer"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <dl className="absolute -bottom-6 left-6 right-6 grid grid-cols-2 gap-4 rounded-2xl border border-border-light bg-white p-5 shadow-[0_24px_48px_-24px_rgb(8_11_17/0.4)] sm:right-auto sm:w-[26rem]">
            <div>
              <dt className="text-[13px] text-foreground/65">Client</dt>
              <dd className="mt-1 text-[16px] font-semibold text-foreground">Software development company</dd>
            </div>
            <div>
              <dt className="text-[13px] text-foreground/65">Markets</dt>
              <dd className="mt-1 text-[16px] font-semibold text-foreground">{cs.markets?.join(" & ")}</dd>
            </div>
          </dl>
        </div>

        <div className="pt-6 lg:col-span-6 lg:pt-0">
          <p className="text-[15px] font-semibold text-accent">Case study</p>
          <h2
            id="case-teaser-heading"
            className="mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-5xl"
          >
            Reaching US and UK buyers for a software company.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-foreground/70 sm:text-xl">
            The company had a strong service but no reliable way to find the
            right businesses abroad — or the people inside them who make the
            decision. We built the research and outreach process from scratch.
          </p>
          <ul className="mt-8 space-y-3.5">
            {highlights.map((h) => (
              <li key={h} className="flex gap-3 text-[17px] text-foreground/85">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-verified">
                  <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} aria-hidden="true" />
                </span>
                {h}
              </li>
            ))}
          </ul>
          <Link
            href={`/case-studies/${cs.slug}`}
            className="mt-10 inline-flex h-13 items-center gap-2 rounded-md bg-ink px-7 text-[16px] font-semibold text-white transition-colors hover:bg-accent"
          >
            Read the full case study
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
