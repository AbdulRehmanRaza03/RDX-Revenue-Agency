import type { Metadata } from "next";
import { ServicePage } from "@/components/seo/ServicePage";

export const metadata: Metadata = {
  title: "Decision-Maker Research Services",
  description:
    "Identify the right decision-makers in your target accounts. We map buying roles and provide verified contact profiles for B2B outreach.",
  alternates: { canonical: "/services/decision-maker-research" },
};

export default function Page() {
  return <ServicePage slug="decision-maker-research" />;
}
