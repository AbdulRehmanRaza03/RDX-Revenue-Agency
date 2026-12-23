import type { Metadata } from "next";
import { ServicePage } from "@/components/seo/ServicePage";

export const metadata: Metadata = {
  title: "B2B Lead Database Building Services",
  description:
    "Build a qualified, verified B2B lead database. Clean contact data, deduplicated lists, and organized prospect records for your outreach.",
  alternates: { canonical: "/services/lead-database-building" },
};

export default function Page() {
  return <ServicePage slug="lead-database-building" />;
}
