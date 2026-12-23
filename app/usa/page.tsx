import type { Metadata } from "next";
import { MarketPage } from "@/components/sections/MarketPage";

export const metadata: Metadata = {
  title: "B2B Lead Generation Agency USA",
  description:
    "B2B lead generation and appointment setting for SaaS and IT companies in the United States. Research-led outbound, verified data, and bookable meetings.",
  alternates: { canonical: "/usa" },
};

export default function Page() {
  return <MarketPage slug="usa" />;
}
