import Image from "next/image";
import { MapPin, MessageSquareQuote, ShieldCheck } from "lucide-react";
import { CheckList, CtaBand, FaqList, PhotoHero, ProblemBand, SectionHeading, StepsTimeline } from "@/components/sections/blocks";
import { markets } from "@/lib/markets";
import { photos } from "@/lib/photos";

export function MarketPage({ slug }: { slug: "usa" | "uk" }) {
  const m = markets[slug];
  return (
    <>
      <PhotoHero
        crumbs={[{ label: m.country }]}
        eyebrow={`Outbound for ${m.short} companies`}
        title={m.headline}
        lead={m.intro}
        image={m.image}
        imageAlt={m.imageAlt}
      />

      <section className="border-b border-border-light bg-paper">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {m.facts.map((f) => (
            <div key={f.label} className="border-l-2 border-accent pl-4">
              <dt className="text-[14px] text-foreground/55">{f.label}</dt>
              <dd className="mt-1 font-display text-xl font-bold">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ProblemBand title={`Why outbound into the ${m.short} is hard`} problems={m.problems} />

      <StepsTimeline title={`How we run a ${m.short} campaign`} lead="Research, verification, writing and booking — tuned for this market." steps={m.howWeWork} />

      <section className="bg-paper py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-45px_rgb(8_11_17/0.5)]">
            <Image src={m.storyImage} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" quality={85} className="object-cover" />
          </div>
          <div className="space-y-6">
            <div className="rounded-3xl border border-border-light bg-white p-7">
              <p className="flex items-center gap-2 font-display text-xl font-bold"><ShieldCheck className="h-6 w-6 text-verified" aria-hidden="true" /> {m.rules.title}</p>
              <CheckList items={m.rules.points} className="mt-5" />
            </div>
            <div className="rounded-3xl bg-ink p-7 text-white">
              <p className="flex items-center gap-2 font-display text-xl font-bold"><MessageSquareQuote className="h-6 w-6 text-[#8db4ff]" aria-hidden="true" /> How {m.short} buyers like to be approached</p>
              <ul className="mt-4 space-y-2.5">
                {m.culture.map((c) => (
                  <li key={c} className="text-[16px] text-white/80">— {c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={`Where in the ${m.short} we find your buyers`} lead="Every major business region — and the smaller hubs your competitors ignore." />
          <ul className="mt-8 flex flex-wrap gap-3">
            {m.regions.map((r) => (
              <li key={r} className="inline-flex items-center gap-2 rounded-full border border-border-light bg-paper px-4 py-2 text-[15px] font-medium">
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" /> {r}
              </li>
            ))}
            <li className="rounded-full bg-blue-tint px-4 py-2 text-[15px] font-semibold text-accent-hover">and more</li>
          </ul>
        </div>
      </section>

      <FaqList faqs={m.faqs} />
      <CtaBand title={`Ready to open the ${m.short} market?`} lead="Start with a paid 30-day pilot. We plan the first campaign with you on a free call." image={photos.dealHandshake} />
    </>
  );
}
