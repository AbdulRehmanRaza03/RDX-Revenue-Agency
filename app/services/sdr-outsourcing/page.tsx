import type { Metadata } from "next";
import { ServicePage } from "@/components/seo/ServicePage";

export const metadata: Metadata = {
  title: "SDR Outsourcing & Outbound Sales | RDX Revenue Agency",
  description:
    "Outsource your outbound SDR function to RDX. Research-led prospecting, verified data, and booked meetings — without hiring or onboarding an internal team.",
  alternates: { canonical: "/services/sdr-outsourcing" },
};

export default function Page() {
  return (
    <ServicePage
      title="SDR Outsourcing"
      intro="Hiring and training an internal SDR team is slow and expensive. We give you a ready-to-run outbound motion: research-led prospecting, verified contact data, and disciplined follow-up that books meetings — so you skip the overhead and ramp-up time."
      deliverables={[
        "Dedicated outbound prospecting without in-house hiring",
        "ICP definition and target account mapping",
        "Verified decision-maker contact data",
        "Personalized cold email and LinkedIn sequences",
        "Qualified meeting booking and handoff",
        "Weekly reporting and pipeline visibility",
      ]}
      faqs={[
        {
          q: "Is outsourcing cheaper than hiring an SDR?",
          a: "For many companies it is, once you account for salary, tools, training, and ramp-up time. We provide a ready-to-run motion you can stop or scale without long-term contracts.",
        },
        {
          q: "How do you stay on-brand?",
          a: "We work from your messaging and value proposition, approve sequences with you before launch, and run outreach on dedicated sending domains to protect your reputation.",
        },
        {
          q: "Can I start with a pilot?",
          a: "Yes. A focused 30-day pilot lets you evaluate the process and quality of meetings before committing to a longer engagement.",
        },
      ]}
    />
  );
}
