import type { Metadata } from "next";
import { ServicePage } from "@/components/seo/ServicePage";

export const metadata: Metadata = {
  title: "Personalized Cold Email Outreach Services",
  description:
    "Personalized cold email outreach built on real research — compliant campaigns that earn replies instead of bounces. B2B cold email services.",
  alternates: { canonical: "/services/cold-email-outreach" },
};

export default function Page() {
  return (
    <ServicePage
      title="Cold Email Outreach"
      intro="Cold email works when it is relevant and respectful. We prepare personalized, compliant campaigns grounded in real research — so your messages earn replies, not complaints."
      deliverables={[
        "Personalized cold email copy & sequences",
        "Campaign setup and sending management",
        "Compliance-aware messaging",
        "Follow-up cadence design",
        "Deliverability monitoring",
        "Reply tracking and honest reporting",
      ]}
      faqs={[
        {
          q: "Is cold email outreach compliant?",
          a: "We follow deliverability best practices and applicable rules for the recipient's jurisdiction. The owner verifies sender identity, opt-out handling, and lawful data use before any campaign.",
        },
        {
          q: "How is your outreach personalized?",
          a: "Each message references the prospect's specific context — their company, role, and likely needs — grounded in research, not generic placeholders.",
        },
      ]}
    />
  );
}
