import type { Metadata } from "next";
import { ServicePage } from "@/components/seo/ServicePage";

export const metadata: Metadata = {
  title: "SDR Outsourcing & Outbound Sales",
  description:
    "Outsource your outbound SDR function to RDX. Research-led prospecting, verified data, and booked meetings — without hiring or onboarding an internal team.",
  alternates: { canonical: "/services/sdr-outsourcing" },
};

export default function Page() {
  return <ServicePage slug="sdr-outsourcing" />;
}
