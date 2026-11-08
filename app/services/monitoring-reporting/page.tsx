import type { Metadata } from "next";
import { ServicePage } from "@/components/seo/ServicePage";

export const metadata: Metadata = {
  title: "Outbound Campaign Monitoring & Transparent Reporting",
  description:
    "Real-time campaign monitoring, deliverability tracking, response classification, and transparent reporting. No inflated metrics, just honest performance data.",
  alternates: { canonical: "/services/monitoring-reporting" },
};

export default function Page() {
  return (
    <ServicePage
      title="Monitoring & Reporting"
      intro="Outbound sales succeed on iterative data, not guesswork. We track deliverability, inbox health, response rates, and meeting opportunities with 100% transparency — giving you clear actionable insights on what's working and where to optimize next."
      deliverables={[
        "Real-time inbox placement and domain health monitoring",
        "Open, click, reply, and positive sentiment tracking",
        "Weekly transparent executive performance reports",
        "Response classification & qualified lead handoff",
        "A/B copy and subject line testing insights",
        "Strategic next-step recommendations and pipeline feedback",
      ]}
      faqs={[
        {
          q: "How often will we receive campaign performance reports?",
          a: "You receive ongoing weekly performance summaries with full metrics transparency, alongside immediate real-time Slack/email notifications whenever a qualified prospect expresses interest or books a call.",
        },
        {
          q: "What metrics do you measure?",
          a: "We track inbox deliverability rate, bounce rate, open rate, reply rate, positive response rate, and qualified meetings booked. We never inflate statistics or hide underperforming segments.",
        },
        {
          q: "What happens if a campaign underperforms?",
          a: "We review targeting criteria, ICP definition, and message framing immediately. Our reporting identifies exactly where the friction lies (deliverability, messaging, or offer fit) so we make data-driven adjustments.",
        },
      ]}
    />
  );
}
