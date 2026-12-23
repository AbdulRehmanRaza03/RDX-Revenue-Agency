import type { Metadata } from "next";
import { ServicePage } from "@/components/seo/ServicePage";

export const metadata: Metadata = {
  title: "B2B Prospect Research Services",
  description:
    "B2B prospect research services — identify target companies, map accounts, and find the decision-makers who can buy. Accurate, verified prospect data.",
  alternates: { canonical: "/services/b2b-prospect-research" },
};

export default function Page() {
  return <ServicePage slug="b2b-prospect-research" />;
}
