import type { Metadata } from "next";
import { LegalPage, P } from "@/components/seo/LegalPage";
import { legalConfig, legalTools } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How RDX Revenue Agency collects, uses, and protects personal data — for website visitors, clients, and B2B prospects reached through outreach.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  const e = legalConfig;
  const tools = legalTools;

  return (
    <LegalPage
      title="Privacy Policy"
      intro="This Privacy Policy explains how RDX Revenue Agency collects, uses, and protects personal data. Part 1 covers website visitors, enquiries, and clients. Part 2 covers prospect and business-contact data processed for outreach on behalf of our clients."
      sections={[
        {
          id: "part1",
          title: "Part 1 — Website visitors, enquiries, and clients",
          body: <P>The sections below describe how we handle your data when you visit our website, contact us, or engage our services.</P>,
        },
        {
          id: "who-we-are",
          title: "Who we are",
          body: (
            <>
              <P><strong>{e.entityName}</strong> ({e.entityFullForm}) provides B2B lead generation and cold outreach services. For any privacy request, contact us at <a href={`mailto:${e.contactEmail}`} className="text-accent underline">{e.contactEmail}</a>.</P>
              <P>Registered address: {e.registeredAddress}.</P>
            </>
          ),
        },
        {
          id: "data-we-collect",
          title: "Data we collect",
          body: (
            <>
              <P>When you contact us or book a call, we collect your name, email, company name, role, message, and selected package or offering. Technical data (IP address, device, browser, pages viewed) may be collected automatically.</P>
              <P>For clients, we collect onboarding and billing information necessary to provide the Services. We do not use analytics or advertising cookies or third-party tracking on this website.</P>
            </>
          ),
        },
        {
          id: "purposes-and-bases",
          title: "Purposes and lawful bases",
          body: (
            <>
              <P>We process personal data to respond to enquiries (consent / legitimate interests), provide the Services (contract), comply with legal obligations, and pursue legitimate interests such as improving our services. Where required, we obtain consent before marketing communications.</P>
            </>
          ),
        },
        {
          id: "sharing",
          title: "Sharing and service providers",
          body: (
            <>
              <P>We share personal data only as necessary with trusted providers: hosting, {tools.storage}, {tools.email}, and customer relationship management (CRM) tools. <strong>We do not sell personal data.</strong></P>
            </>
          ),
        },
        {
          id: "international-transfers",
          title: "International transfers and safeguards",
          body: (
            <>
              <P>RDX operates from Pakistan and serves clients and prospects in the US, UK, and EU. International transfers rely on appropriate safeguards set out in the applicable agreement or DPA.</P>
            </>
          ),
        },
        {
          id: "retention-security-cookies",
          title: "Retention, security, cookies, and changes",
          body: (
            <>
              <P><strong>Retention:</strong> we retain personal data only as long as necessary [SUGGESTED DEFAULT: contact data up to 24 months; client data for the engagement term plus required retention — to be confirmed by the owner].</P>
              <P><strong>Security:</strong> we apply reasonable technical and organizational measures, without overclaiming absolute security.</P>
              <P><strong>Cookies:</strong> see our <a href="/cookie-policy" className="text-accent underline">Cookie Policy</a>. This website is not directed at under-18s. We may update this policy, effective when posted.</P>
            </>
          ),
        },
        {
          id: "part2",
          title: "Part 2 — Prospect and business-contact data (outreach)",
          body: <P>This part describes how we process personal data about the B2B prospects we research and contact on behalf of our clients. This is a transparency notice (in the style of GDPR Article 14).</P>,
        },
        {
          id: "categories-and-sources",
          title: "Categories and sources of prospect data",
          body: (
            <>
              <P>We process business-contact data such as business name, role/title, business email, business phone, and public professional profile information.</P>
              <P>Sources include publicly available professional sources, client-provided lists, and lawful business data. We do not name specific data providers unless confirmed.</P>
            </>
          ),
        },
        {
          id: "purposes-outreach",
          title: "Purposes and lawful basis for outreach",
          body: (
            <>
              <P>We process prospect data to conduct B2B outreach on behalf of our clients. Our lawful basis is legitimate interests (with objection and opt-out rights at any time), or consent where required by local law.</P>
              <P>Recipients include {tools.email} and CRM tools used to run outreach.</P>
            </>
          ),
        },
        {
          id: "opt-out",
          title: "How to opt out",
          body: (
            <>
              <P>Anyone may opt out of outreach or request deletion at any time via our <a href="/opt-out" className="text-accent underline">Opt-Out page</a>. Opt-out requests are honored promptly and added to our suppression lists.</P>
            </>
          ),
        },
        {
          id: "rights",
          title: "Your rights",
          body: (
            <>
              <P>Depending on your location, you may have rights to access, correct, delete, restrict, or object to processing, and to data portability (EU/UK), or to know, delete, opt out, and be free from discrimination (California and similar US state laws). You may lodge a complaint with a supervisory authority (such as the UK ICO or the relevant EU authority).</P>
              <P>RDX may act as controller or processor depending on the engagement, as defined in the applicable agreement.</P>
            </>
          ),
        },
      ]}
    />
  );
}
