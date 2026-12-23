import type { Metadata } from "next";
import { ServicePage } from "@/components/seo/ServicePage";

export const metadata: Metadata = {
  title: "Outbound Campaign Monitoring & Transparent Reporting",
  description:
    "Real-time campaign monitoring, deliverability tracking, response classification, and transparent reporting. No inflated metrics, just honest performance data.",
  alternates: { canonical: "/services/monitoring-reporting" },
};

export default function Page() {
  return <ServicePage slug="monitoring-reporting" />;
}
