import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Radar, Users } from "lucide-react";
import { industries } from "@/lib/industries";
import { CheckList, CtaBand, FaqList, PhotoHero, ProblemBand, SectionHeading } from "@/components/sections/blocks";
import { photos } from "@/lib/photos";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) return {};
  return {
    title: `Lead Generation for ${industry.name}`,
    description: `${industry.headline} B2B lead generation for ${industry.name.toLowerCase()} in the USA, UK, UAE and Asia.`,
    alternates: { canonical: `/industries/${industry.slug}` },
  };
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) notFound();
  const others = industries.filter((i) => i.slug !== slug).slice(0, 3);

  return (
    <>
      <PhotoHero
        crumbs={[{ label: "Industries", href: "/industries" }, { label: industry.name }]}
        eyebrow={`Lead generation for ${industry.shortName}`}
        title={industry.headline}
        lead={industry.description}
        image={industry.image}
        imageAlt={industry.imageAlt}
        chips={["USA", "UK", "UAE", "Asia"]}
      />

      <ProblemBand
        title={`The pipeline problems ${industry.shortName} companies tell us about`}
        lead="If one of these sounds familiar, you are not alone — and each one has a clear fix."
        problems={industry.problems}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="How RDX solves it" lead="Four things we do differently for this industry." />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {industry.solution.map((s, i) => (
              <li key={s.title} className="flex gap-5 rounded-3xl border border-border-light bg-paper p-7">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent font-display text-lg font-bold text-white">{i + 1}</span>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-foreground/70">{s.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-45px_rgb(8_11_17/0.5)]">
            <Image src={industry.storyImage} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" quality={85} className="object-cover" />
          </div>
          <div>
            <SectionHeading title={industry.storyTitle} />
            <ol className="mt-8 space-y-6">
              {industry.story.map((p, i) => (
                <li key={i} className="flex gap-4">
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-[14px] font-bold text-white">{i + 1}</span>
                  <p className="text-[17px] leading-relaxed text-foreground/75">{p}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="rounded-3xl bg-ink p-8 text-white">
            <Users className="h-8 w-8 text-[#8db4ff]" aria-hidden="true" />
            <h3 className="mt-5 font-display text-2xl font-bold">Who we reach</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {industry.decisionMakers.map((d) => (
                <li key={d} className="rounded-full bg-white/10 px-3 py-1.5 text-[14px]">{d}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-border-light bg-blue-tint p-8">
            <Radar className="h-8 w-8 text-accent" aria-hidden="true" />
            <h3 className="mt-5 font-display text-2xl font-bold">Buying signals we track</h3>
            <ul className="mt-5 space-y-2.5">
              {industry.signals.map((s) => (
                <li key={s} className="flex gap-2.5 text-[15px] text-foreground/80">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-border-light bg-white p-8">
            <h3 className="font-display text-2xl font-bold">What you get</h3>
            <CheckList items={industry.deliverables} className="mt-5" />
            <Link href="/pricing" className="mt-6 inline-block text-[15px] font-semibold text-accent">Packages from $500</Link>
          </div>
        </div>
      </section>

      <FaqList faqs={industry.faqs} />

      <section className="border-t border-border-light bg-paper py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Other industries we work with" />
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/industries/${o.slug}`} className="group block overflow-hidden rounded-3xl border border-border-light bg-white transition-all hover:-translate-y-1">
                  <div className="relative aspect-[16/9]">
                    <Image src={o.image} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-6">
                    <p className="flex items-center justify-between font-display text-xl font-bold group-hover:text-accent">
                      {o.name} <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </p>
                    <p className="mt-1.5 text-[15px] text-foreground/60">{o.tagline}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={`Let’s plan your ${industry.shortName} campaign.`} lead="A free 30-minute call to look at your ideal customers and markets. You leave with a plan either way." image={photos.dealHandshake} />
    </>
  );
}
