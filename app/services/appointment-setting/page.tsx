import type { Metadata } from "next";
import { ServicePage } from "@/components/seo/ServicePage";

export const metadata: Metadata = {
  title: "B2B Appointment Setting Services",
  description:
    "B2B appointment setting for SaaS and IT companies. Book qualified meetings with decision-makers through research-led cold email and LinkedIn outreach.",
  alternates: { canonical: "/services/appointment-setting" },
};

export default function Page() {
  return <ServicePage slug="appointment-setting" />;
}
