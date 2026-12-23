import type { Metadata } from "next";
import { LegalPage, P } from "@/components/seo/LegalPage";

export const metadata: Metadata = {
  title: "Anti-Spam & Responsible Outreach Policy",
  description:
    "How RDX Revenue Agency runs B2B cold email responsibly: CAN-SPAM, UK PECR and GDPR compliance, honest sender identity, verified data, low sending volumes and one-click opt-out.",
  alternates: { canonical: "/acceptable-use-and-anti-spam" },
  robots: { index: true, follow: true },
};

const list = "ml-5 list-disc flex flex-col gap-1.5";

export default function AcceptableUsePage() {
  return (
    <LegalPage
      title="Anti-Spam & Responsible Outreach Policy"
      meta={{ lastUpdated: "December 23, 2026" }}
      intro="We contact businesses by email on behalf of our clients. This page explains, in plain language, the rules we follow so that every message is honest, relevant and easy to stop, and the requests we refuse."
      sections={[
        {
          id: "why",
          title: "Why this page exists",
          body: (
            <>
              <P>Cold email is legal for business-to-business contact in the United States, the United Kingdom and most other markets, but only when it follows clear rules. Spam is what happens when those rules are ignored.</P>
              <P>This policy is our public promise to three groups of people:</P>
              <ul className={list}>
                <li><strong>People who receive our emails:</strong> you will always know who wrote to you and how to make it stop.</li>
                <li><strong>Our clients:</strong> their brand and email domains are protected, because we never run campaigns that risk complaints or blacklisting.</li>
                <li><strong>Email providers</strong> such as Google, Microsoft and Yahoo: we meet their sender requirements.</li>
              </ul>
            </>
          ),
        },
        {
          id: "laws",
          title: "The laws and rules we follow",
          body: (
            <ul className={list}>
              <li><strong>CAN-SPAM Act (United States):</strong> truthful sender and subject line, a real postal address and a working opt-out honoured within 10 business days. We act on opt-outs much faster.</li>
              <li><strong>UK PECR and UK GDPR:</strong> we contact people only in their business role (corporate subscribers), with a clear legitimate interest, and we explain where their details came from on request.</li>
              <li><strong>EU GDPR:</strong> we use business contact data only where there is a legitimate interest that matches the person’s job, and we respect objections at once.</li>
              <li><strong>Gmail, Yahoo and Outlook sender rules:</strong> authenticated domains (SPF, DKIM and DMARC), low complaint rates and easy unsubscribe.</li>
            </ul>
          ),
        },
        {
          id: "outreach-standards",
          title: "How every campaign is run",
          body: (
            <ul className={list}>
              <li><strong>Real sender, real company:</strong> every email names the person and business sending it. No fake names or personas.</li>
              <li><strong>Honest subject lines:</strong> the subject matches the message. No “Re:” or “Fwd:” tricks.</li>
              <li><strong>Relevant people only:</strong> we contact decision-makers whose role fits the offer, never consumers or random lists.</li>
              <li><strong>Verified data:</strong> every address is checked before sending, so we do not hit dead or trap mailboxes.</li>
              <li><strong>Low, human volumes:</strong> each mailbox sends a small number of personalised emails per day, after proper warm-up.</li>
              <li><strong>Short follow-ups:</strong> a few polite follow-ups at most, then we stop if there is no reply.</li>
              <li><strong>Easy opt-out:</strong> every email offers a simple way to say “no thanks”. One reply or one click is enough.</li>
            </ul>
          ),
        },
        {
          id: "data-sources",
          title: "Where contact details come from",
          body: (
            <>
              <P>We research prospects from public business sources, such as company websites and professional profiles, and from reputable B2B data providers that state they collect data lawfully. Every contact is reviewed and verified before it is used.</P>
              <P>We never buy scraped lists of unknown origin, harvest personal email addresses or use data from breaches.</P>
            </>
          ),
        },
        {
          id: "prohibited",
          title: "Requests we refuse",
          body: (
            <>
              <P>We will turn down any client request, or stop a campaign, that involves:</P>
              <ul className={list}>
                <li>Emailing consumers, purchased lists or people who have opted out.</li>
                <li>Fake identities, misleading subject lines or false claims.</li>
                <li>Illegal, adult, gambling, weapons, “get rich quick” or other harmful offers.</li>
                <li>Hiding the sender’s identity or physical address.</li>
                <li>Breaking the terms of email or LinkedIn platforms, or automating harassment.</li>
              </ul>
            </>
          ),
        },
        {
          id: "suppression",
          title: "What happens when someone opts out",
          body: (
            <>
              <P>The address is added to a permanent “do not contact” list across all our campaigns and clients, not just the one that emailed. We keep only what is needed to make sure you are not contacted again.</P>
              <P>You can also ask us to tell you what data we hold about you, or to delete it.</P>
            </>
          ),
        },
        {
          id: "opt-out",
          title: "Stop our emails or report a problem",
          body: (
            <P>
              Use our <a href="/opt-out" className="text-accent underline">opt-out page</a>, reply “unsubscribe” to any email, or write to{" "}
              <a href="mailto:info@rdxrevenue.agency" className="text-accent underline">info@rdxrevenue.agency</a>. If you think one of our emails broke these rules, tell us and we will look into it personally.
            </P>
          ),
        },
      ]}
    />
  );
}
