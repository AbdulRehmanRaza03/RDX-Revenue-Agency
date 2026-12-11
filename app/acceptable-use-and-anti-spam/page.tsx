import type { Metadata } from "next";
import { LegalPage, P } from "@/components/seo/LegalPage";

export const metadata: Metadata = {
  title: "Acceptable Use & Anti-Spam Policy",
  description:
    "RDX Revenue Agency's outreach standards: truthful, identifiable, opt-out-friendly B2B cold email that complies with anti-spam law.",
  alternates: { canonical: "/acceptable-use-and-anti-spam" },
  robots: { index: false, follow: true },
};

export default function AcceptableUsePage() {
  return (
    <LegalPage
      title="Acceptable Use & Anti-Spam Policy"
      intro="This policy describes the outreach standards RDX Revenue Agency follows and the practices our clients must not instruct us to perform."
      sections={[
        {
          id: "outreach-standards",
          title: "Our outreach standards",
          body: (
            <>
              <P>RDX conducts B2B outreach that is identifiable, truthful, and respectful of recipients. Specifically, we:</P>
              <ul className="ml-5 list-disc flex flex-col gap-1">
                <li>Use an identifiable, accurate sender identity.</li>
                <li>Use truthful subject lines and non-deceptive content.</li>
                <li>Include identity and physical-address transparency where required by law.</li>
                <li>Provide a clear, easy way to opt out.</li>
                <li>Honor opt-out and suppression requests promptly.</li>
                <li>Avoid deceptive practices and misleading claims.</li>
              </ul>
            </>
          ),
        },
        {
          id: "prohibited",
          title: "Prohibited practices",
          body: (
            <>
              <P>The following are prohibited and neither RDX nor clients will engage in them:</P>
              <ul className="ml-5 list-disc flex flex-col gap-1">
                <li>Unauthorized scraping or data collection.</li>
                <li>Creating fake accounts or personas.</li>
                <li>Deceptive sender identity or subject lines.</li>
                <li>Using purchased or illegally obtained lists.</li>
                <li>Prohibited automation or harassment.</li>
                <li>Sending unlawful or deceptive offers.</li>
              </ul>
            </>
          ),
        },
        {
          id: "platform-compliance",
          title: "Platform compliance",
          body: (
            <P>RDX complies with the terms of the platforms it uses (email sending platforms, LinkedIn, and CRM tools) and will not run campaigns that risk account or domain suspension.</P>
          ),
        },
        {
          id: "client-obligations",
          title: "What clients must not instruct",
          body: (
            <P>Clients must not instruct RDX to perform prohibited practices, send misleading content, contact individuals who have opted out, or engage in any activity that would breach applicable anti-spam, privacy, or platform rules.</P>
          ),
        },
        {
          id: "opt-out",
          title: "Opting out",
          body: (
            <P>Recipients can opt out of outreach at any time via our <a href="/opt-out" className="text-accent underline">Opt-Out page</a> or by contacting <a href="/contact" className="text-accent underline">us directly</a>.</P>
          ),
        },
      ]}
    />
  );
}
