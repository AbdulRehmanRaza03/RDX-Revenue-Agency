import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Target } from "lucide-react";
import {
  CheckList,
  CtaBand,
  FaqList,
  PhotoHero,
  ProblemBand,
  SectionHeading,
  StepsTimeline,
  VideoBand,
} from "@/components/sections/blocks";
import { ServiceSample } from "@/components/sections/ServiceSample";
import { baseUrl } from "@/lib/seo";
import { serviceContent } from "@/lib/service-content";
import { photos } from "@/lib/photos";

/**
 * Full service page: photo hero, the problem, how we run it step by step,
 * an optional video, what you receive (with a sample), who it suits, FAQs,
 * related services and a closing call to action.
 */
export function ServicePage({ slug }: { slug: string }) {
  const s = serviceContent[slug];
  if (!s) throw new Error(`Unknown service: ${slug}`);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: s.title,
    name: s.title,
    description: s.intro,
    provider: { "@type": "Organization", name: "RDX Revenue Agency", url: baseUrl },
    areaServed: ["United States", "United Kingdom", "United Arab Emirates", "Asia"],
  };

  const related = Object.values(serviceContent).filter((r) => r.slug !== slug).slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />

      <PhotoHero
        crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]}
        eyebrow={s.title}
        title={s.headline}
        lead={s.intro}
        image={s.image}
        imageAlt={s.imageAlt}
      />

      <ProblemBand title={s.problemTitle} problems={s.problems} />

      <StepsTimeline title="How we run it, step by step" lead="The same checked process for every client. You can see what each step hands over to the next." steps={s.steps} />

      {s.video && <VideoBand src={s.video.src} caption={s.video.caption} poster={s.image} />}

      <section className="bg-paper py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <SectionHeading title="What you receive" lead="Clear deliverables, agreed before we start." />
            <CheckList items={s.deliverables} className="mt-8" />
            <div className="mt-10 rounded-2xl border border-border-light bg-white p-6">
              <p className="flex items-center gap-2 text-[15px] font-bold text-foreground">
                <Target className="h-5 w-5 text-accent" aria-hidden="true" /> Best for
              </p>
              <ul className="mt-3 space-y-2">
                {s.bestFor.map((b) => (
                  <li key={b} className="text-[16px] text-foreground/75">— {b}</li>
                ))}
              </ul>
              <p className="mt-5 border-t border-border-light pt-4 text-[15px] text-foreground/65">
                Included in every package, starting with the{" "}
                <Link href="/pricing" className="font-semibold text-accent">$500 30-day pilot</Link>.
              </p>
            </div>
          </div>
          <div className="lg:sticky lg:top-28">
            <h3 className="font-display text-2xl font-bold tracking-tight">{s.sampleTitle}</h3>
            <p className="mb-6 mt-2 text-[16px] text-foreground/65">{s.sampleLead}</p>
            <ServiceSample kind={s.sample} />
          </div>
        </div>
      </section>

      <FaqList faqs={s.faqs} />

      <section className="border-t border-border-light bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Works well together with" />
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/services/${r.slug}`} className="group block overflow-hidden rounded-3xl border border-border-light bg-white transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgb(11_95_255/0.5)]">
                  <div className="relative aspect-[16/9]">
                    <Image src={r.image} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-6">
                    <p className="flex items-center justify-between font-display text-xl font-bold tracking-tight group-hover:text-accent">
                      {r.title} <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </p>
                    <p className="mt-2 text-[15px] leading-relaxed text-foreground/65">{r.headline}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={`Start with ${s.title.toLowerCase()} in a 30-day pilot.`} lead="A paid $500 pilot with no long-term contract. We plan it with you on a free 30-minute call." image={photos.dealHandshake} />
    </>
  );
}
