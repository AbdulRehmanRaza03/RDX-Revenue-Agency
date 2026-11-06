import type { Metadata } from "next";
import { ServicePage } from "@/components/seo/ServicePage";

export const metadata: Metadata = {
  title: "Decision-Maker Research Services",
  description:
    "Identify the right decision-makers in your target accounts. We map buying roles and provide verified contact profiles for B2B outreach.",
  alternates: { canonical: "/services/decision-maker-research" },
};

export default function Page() {
  return (
    <ServicePage
      title="Decision-Maker Research"
      intro="Sending outreach to the wrong person wastes the entire campaign. We identify the decision-makers and influencers in each account, so your message reaches someone who can act."
      deliverables={[
        "Decision-maker identification per account",
        "Buying-role mapping (champion, economic buyer, end user)",
        "Contact profile enrichment",
        "Verified business email addresses",
        "Personalization notes for each contact",
        "Prioritized outreach list",
      ]}
      faqs={[
        {
          q: "Why is decision-maker research important?",
          a: "B2B buying often involves multiple people. Identifying the right decision-maker and their role dramatically improves reply rates and conversation quality.",
        },
        {
          q: "Do you rely only on job titles?",
          a: "No. Titles vary between companies. We look at the actual role, responsibilities, and buying influence, not just the label.",
        },
      ]}
    />
  );
}
