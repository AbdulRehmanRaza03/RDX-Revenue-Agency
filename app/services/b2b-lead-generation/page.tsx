import type { Metadata } from "next";
import { ServicePage } from "@/components/seo/ServicePage";

export const metadata: Metadata = {
  title: "B2B Lead Generation Services for SaaS & IT",
  description:
    "Research-led B2B lead generation for SaaS and IT companies. ICP definition, target account mapping, verified decision-maker data, and qualified outreach.",
  alternates: { canonical: "/services/b2b-lead-generation" },
};

export default function Page() {
  return <ServicePage slug="b2b-lead-generation" />;
}
