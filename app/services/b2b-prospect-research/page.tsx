import type { Metadata } from "next";
import { ServicePage } from "@/components/seo/ServicePage";

export const metadata: Metadata = {
  title: "B2B Prospect Research Services",
  description:
    "B2B prospect research services — identify target companies, map accounts, and find the decision-makers who can buy. Accurate, verified prospect data.",
  alternates: { canonical: "/services/b2b-prospect-research" },
};

export default function Page() {
  return (
    <ServicePage
      title="B2B Prospect Research"
      intro="Accurate prospect research is the foundation of every successful outbound campaign. We identify the companies that fit your offer and the specific people within them who can act."
      deliverables={[
        "Target company identification & prioritization",
        "Account mapping by size, stack, and fit",
        "Decision-maker identification & role mapping",
        "Company research notes for personalization",
        "Verified business contact data",
        "Organized, reusable prospect records",
      ]}
      faqs={[
        {
          q: "What is B2B prospect research?",
          a: "It is the process of identifying and qualifying the businesses and individuals most likely to buy from you — before you spend effort reaching out.",
        },
        {
          q: "How do you verify prospect data?",
          a: "We research accounts and decision-makers, discover business emails, and verify them before any outreach, so your list is clean and deliverable.",
        },
      ]}
    />
  );
}
