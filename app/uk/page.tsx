import type { Metadata } from "next";
import { MarketPage } from "@/components/sections/MarketPage";

export const metadata: Metadata = {
  title: "B2B Lead Generation Agency UK",
  description:
    "B2B lead generation and appointment setting for SaaS and IT companies in the United Kingdom. Research-led outbound, verified data, and booked meetings.",
  alternates: { canonical: "/uk" },
};

export default function Page() {
  return <MarketPage slug="uk" />;
}
