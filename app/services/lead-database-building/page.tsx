import type { Metadata } from "next";
import { ServicePage } from "@/components/seo/ServicePage";

export const metadata: Metadata = {
  title: "B2B Lead Database Building Services",
  description:
    "Build a qualified, verified B2B lead database. Clean contact data, deduplicated lists, and organized prospect records for your outreach.",
  alternates: { canonical: "/services/lead-database-building" },
};

export default function Page() {
  return (
    <ServicePage
      title="Lead Database Building"
      intro="A clean, organized lead database is the difference between a productive outreach motion and wasted effort. We build qualified B2B prospect lists that are verified, deduplicated, and ready to use."
      deliverables={[
        "Qualified B2B prospect list building",
        "Business email discovery",
        "Email verification & deliverability checks",
        "Deduplication and data hygiene",
        "Organized, reusable prospect database",
        "Segmentation by fit and priority",
      ]}
      faqs={[
        {
          q: "What is a B2B lead database?",
          a: "It is a structured collection of qualified, verified prospect records — companies, decision-makers, and contact data — organized for outreach.",
        },
        {
          q: "Why is verification important?",
          a: "Unverified data harms deliverability and wastes time. We verify emails and deduplicate lists so your outreach reaches real, relevant people.",
        },
      ]}
    />
  );
}
