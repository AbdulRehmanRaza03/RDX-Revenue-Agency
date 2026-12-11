import type { Metadata } from "next";
import { ServicePage } from "@/components/seo/ServicePage";

export const metadata: Metadata = {
  title: "B2B Lead Generation Services for SaaS & IT | RDX Revenue Agency",
  description:
    "Research-led B2B lead generation for SaaS and IT companies. ICP definition, target account mapping, verified decision-maker data, and qualified outreach.",
  alternates: { canonical: "/services/b2b-lead-generation" },
};

export default function Page() {
  return (
    <ServicePage
      title="B2B Lead Generation"
      intro="We help B2B companies build a predictable outbound pipeline by identifying the right accounts, the right decision-makers, and the right message — then reaching out with a disciplined, honest process."
      deliverables={[
        "Ideal customer profile & buyer committee definition",
        "Prioritized target account list",
        "Decision-maker identification within each account",
        "Verified, deduplicated contact data",
        "Personalized cold email outreach",
        "Honest reporting and next-step recommendations",
      ]}
      faqs={[
        {
          q: "What makes a B2B lead qualified?",
          a: "A qualified lead fits your ideal customer profile, has a stated or inferred need, and involves a decision-maker who can act. We capture these signals so you can prioritize follow-up.",
        },
        {
          q: "How is your process different from spray-and-pray outreach?",
          a: "We research first. Every campaign starts with a defined ICP and verified data, then personalized outreach — not mass blasts to unverified lists.",
        },
        {
          q: "Do you guarantee a number of leads?",
          a: "No. We commit to a disciplined process and honest reporting, not to outcomes we cannot honestly guarantee. Results depend on your market and offer.",
        },
      ]}
    />
  );
}
