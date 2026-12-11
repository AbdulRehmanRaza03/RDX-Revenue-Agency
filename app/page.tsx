import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { SampleDeliverable } from "@/components/home/SampleDeliverable";
import { Pipeline } from "@/components/home/Pipeline";
import { Metrics } from "@/components/home/Metrics";
import { Differentiation } from "@/components/home/Differentiation";
import { OperationalPipeline } from "@/components/home/OperationalPipeline";
import { RoiCalculator } from "@/components/home/RoiCalculator";
import { DiagnosticSection } from "@/components/home/DiagnosticSection";
import { EngagementModel } from "@/components/home/EngagementModel";
import { IndustryTicker } from "@/components/home/IndustryTicker";
import { Testimonials } from "@/components/home/Testimonials";
import { Faq } from "@/components/home/Faq";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: "B2B Lead Generation & Cold Email Agency for SaaS & IT | RDX Revenue Agency",
  description:
    "B2B lead generation & cold email agency for SaaS and IT. Research-led ICP targeting, verified prospect data, and appointment setting. Book your free strategy call.",
  alternates: { canonical: "/" },
};

/**
 * Homepage sections in order:
 * Hero → Industry ticker → Services → Pipeline (How we work) → Metrics →
 * Differentiation → Operational pipeline → ROI Calculator → Diagnostic →
 * Engagement model → Testimonials → FAQ → Final CTA.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <IndustryTicker />
      <ServicesOverview />
      <SampleDeliverable />
      <Pipeline />
      <Metrics />
      <Differentiation />
      <OperationalPipeline />
      <RoiCalculator />
      <DiagnosticSection />
      <EngagementModel />
      <Testimonials />
      <Faq />
      <FinalCta />
    </>
  );
}
