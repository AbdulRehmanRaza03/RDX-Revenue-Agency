import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { Pipeline } from "@/components/home/Pipeline";
import { Metrics } from "@/components/home/Metrics";
import { Differentiation } from "@/components/home/Differentiation";
import { Trust } from "@/components/home/Trust";
import { DiagnosticSection } from "@/components/home/DiagnosticSection";
import { EngagementModel } from "@/components/home/EngagementModel";
import { Faq } from "@/components/home/Faq";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: "RDX Revenue Agency — Turn Data Into Revenue",
  description:
    "B2B cold email lead generation and outbound agency. ICP research, verified contact data, personalized outreach, and honest reporting.",
  alternates: { canonical: "/" },
};

/**
 * Homepage (Section 8.1).
 * Sections in order: Hero → Services → Pipeline (How we work) → Metrics →
 * Differentiation → Trust → Diagnostic → Engagement model → FAQ → Final CTA.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <Pipeline />
      <Metrics />
      <Differentiation />
      <Trust />
      <DiagnosticSection />
      <EngagementModel />
      <Faq />
      <FinalCta />
    </>
  );
}
