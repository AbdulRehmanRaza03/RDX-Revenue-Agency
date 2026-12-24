import { Suspense } from "react";
import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { IndustryTicker } from "@/components/home/IndustryTicker";
import { ResultsStrip } from "@/components/home/ResultsStrip";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { Challenges } from "@/components/home/Challenges";
import { TeamRoles } from "@/components/home/TeamRoles";
import { SampleDeliverable } from "@/components/home/SampleDeliverable";
import { Pipeline } from "@/components/home/Pipeline";
import { Metrics } from "@/components/home/Metrics";
import { CaseStudyTeaser } from "@/components/home/CaseStudyTeaser";
import { RoiSection } from "@/components/home/RoiSection";
import { EngagementModel } from "@/components/home/EngagementModel";
import { Testimonials } from "@/components/home/Testimonials";
import { Faq } from "@/components/home/Faq";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: { absolute: "B2B Lead Generation & Cold Email Agency for SaaS & IT | RDX Revenue Agency" },
  description:
    "B2B lead generation & cold email agency for SaaS and IT. Research-led ICP targeting, verified prospect data, and appointment setting. Start with a $500 30-day pilot.",
  alternates: { canonical: "/" },
};

/**
 * Homepage, in reading order:
 * Hero → who we serve → services → sample deliverable → process →
 * weekly reporting → calculator → pricing → testimonials (only when approved)
 * → FAQ → closing CTA.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <IndustryTicker />
      <ResultsStrip />
      <Challenges />
      <ServicesOverview />
      <SampleDeliverable />
      <Pipeline />
      <CaseStudyTeaser />
      <Metrics />
      <RoiSection />
      <TeamRoles />
      <EngagementModel />
      <Suspense fallback={null}>
        <Testimonials />
      </Suspense>
      <Faq />
      <FinalCta />
    </>
  );
}
