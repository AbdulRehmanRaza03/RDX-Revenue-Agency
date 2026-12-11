import type { Metadata } from "next";
import { ServicePage } from "@/components/seo/ServicePage";

export const metadata: Metadata = {
  title: "B2B Appointment Setting Services | RDX Revenue Agency",
  description:
    "B2B appointment setting for SaaS and IT companies. Book qualified meetings with decision-makers through research-led cold email and LinkedIn outreach.",
  alternates: { canonical: "/services/appointment-setting" },
};

export default function Page() {
  return (
    <ServicePage
      title="Appointment Setting"
      intro="Appointment setting is the bridge between outreach and revenue. We turn verified prospect research and personalized outbound campaigns into qualified meetings already on your calendar — so your sales team spends time selling, not prospecting."
      deliverables={[
        "Qualified meeting booking with decision-makers",
        "Research-backed lead qualification before outreach",
        "Calendar coordination and confirmations",
        "Positive-reply routing and follow-up",
        "Handoff notes so your team walks in prepared",
        "Honest weekly reporting on meetings booked and show rate",
      ]}
      faqs={[
        {
          q: "How do you define a qualified meeting?",
          a: "A qualified meeting is a call with a prospect who matches your ideal customer profile and holds (or influences) budget authority. We agree on qualification criteria before we start.",
        },
        {
          q: "How are meetings booked?",
          a: "We coordinate directly with the prospect and place confirmed meetings on your calendar, with context and notes handed to your team before each call.",
        },
        {
          q: "Do you guarantee a number of meetings?",
          a: "No. We commit to a disciplined process and honest reporting, not to specific meeting counts we cannot guarantee. Results depend on your market, offer, and follow-up.",
        },
      ]}
    />
  );
}
