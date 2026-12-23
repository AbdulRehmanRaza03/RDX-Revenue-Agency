import type { Metadata } from "next";
import { ServicePage } from "@/components/seo/ServicePage";

export const metadata: Metadata = {
  title: "Cold Email Outreach Agency for B2B SaaS",
  description:
    "Personalized, high-deliverability cold email outreach for B2B SaaS. Verified lists, compliant messaging, and sequences that book qualified meetings.",
  alternates: { canonical: "/services/cold-email-outreach" },
};

export default function Page() {
  return <ServicePage slug="cold-email-outreach" />;
}
