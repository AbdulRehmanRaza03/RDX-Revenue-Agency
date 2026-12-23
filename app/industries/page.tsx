import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/lib/industries";
import { CtaBand, PhotoHero, SectionHeading } from "@/components/sections/blocks";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "B2B lead generation for SaaS, IT services, software development agencies, technology companies, B2B service providers and consulting firms.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PhotoHero
        crumbs={[{ label: "Industries" }]}
        eyebrow="Industries"
        title="Outbound built around how your industry buys."
        lead="A SaaS demo, an IT contract and a consulting engagement are sold in very different ways. We tailor the targeting, the buying signals and the message to each one."
        image={photos.softwareTeam}
        imageAlt="A technology team working together"
        chips={["SaaS", "IT services", "Software development", "Technology", "B2B services", "Consulting"]}
      />
      <section className="bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Choose your industry" lead="Each page shows the problems we see, how we solve them and what a campaign delivers." />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <li key={industry.slug}>
                <Link href={`/industries/${industry.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border-light bg-white transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgb(11_95_255/0.5)]">
                  <div className="relative aspect-[16/10]">
                    <Image src={industry.image} alt={industry.imageAlt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h2 className="flex items-center justify-between font-display text-2xl font-bold tracking-tight group-hover:text-accent">
                      {industry.name} <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </h2>
                    <p className="mt-2 text-[16px] leading-relaxed text-foreground/65">{industry.headline}</p>
                    <ul className="mt-5 space-y-1.5 border-t border-border-light pt-5">
                      {industry.challenges.map((c) => (
                        <li key={c} className="text-[14px] text-foreground/60">— {c}</li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Not sure your industry fits?" lead="Tell us what you sell and who buys it. We’ll tell you honestly whether outbound will work." image={photos.dealHandshake} />
    </>
  );
}
