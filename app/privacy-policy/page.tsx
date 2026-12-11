import type { Metadata } from "next";
import { LegalPage, P } from "@/components/seo/LegalPage";
import { legalConfig } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How RDX Revenue Agency collects, uses, stores, and protects personal information — for website visitors, clients, and B2B prospects reached through outreach.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  const e = legalConfig;

  return (
    <LegalPage
      title="Privacy Policy"
      intro={`${e.entityName} (“RDX”, “we”, “our”, or “us”) is committed to protecting the privacy, confidentiality, and security of personal and business information. This Privacy Policy explains how we collect, use, process, store, disclose, and protect information when you visit our website, communicate with us, or use our services.`}
      sections={[
        {
          id: "introduction",
          title: "Introduction",
          body: (
            <>
              <P>{e.entityName} (“RDX”, “we”, “our”, or “us”) is committed to protecting the privacy, confidentiality, and security of personal and business information. This Privacy Policy explains how we collect, use, process, store, disclose, and protect information when you visit our website, communicate with us, or use our services.</P>
              <P>We aim to handle personal information responsibly and transparently in accordance with applicable data protection and privacy laws.</P>
            </>
          ),
        },
        {
          id: "scope",
          title: "Scope of This Policy",
          body: (
            <>
              <P>This Privacy Policy applies to:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Visitors accessing our website.</li>
                <li>Individuals contacting us through email, website forms, or other communication channels.</li>
                <li>Existing and prospective clients.</li>
                <li>Business professionals and decision-makers whose professional information is processed during B2B prospect research and outreach.</li>
                <li>Individuals interacting with our marketing and business development activities.</li>
              </ul>
            </>
          ),
        },
        {
          id: "information-we-collect",
          title: "Information We Collect",
          body: (
            <>
              <P>Depending on your interaction with RDX, we may collect the following categories of information:</P>
              <P><strong>Personal and Contact Information</strong></P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Full name and professional job title.</li>
                <li>Business email address and telephone number.</li>
                <li>Company name and professional contact details.</li>
                <li>Information submitted through website forms or direct communications.</li>
              </ul>
              <P><strong>Business Information</strong></P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Company website, industry, and business location.</li>
                <li>Professional profile and publicly available business information.</li>
                <li>Business requirements, service interests, and communication preferences.</li>
              </ul>
              <P><strong>Technical Information</strong></P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>IP address and browser information.</li>
                <li>Device type, operating system, and website usage information.</li>
                <li>Website interaction and diagnostic information, where applicable.</li>
              </ul>
              <P>We collect only information that is reasonably relevant to our business activities and service delivery.</P>
            </>
          ),
        },
        {
          id: "how-we-collect",
          title: "How We Collect Information",
          body: (
            <>
              <P>We may obtain information through:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Direct communication, including emails and website inquiries.</li>
                <li>Information voluntarily submitted by clients and website visitors.</li>
                <li>Publicly available professional profiles and company websites.</li>
                <li>Authorized business intelligence and prospect research platforms.</li>
                <li>Third-party service providers and business databases.</li>
                <li>Website analytics and similar technologies, where enabled.</li>
              </ul>
              <P>We do not intentionally seek sensitive personal information for routine B2B prospecting activities.</P>
            </>
          ),
        },
        {
          id: "how-we-use",
          title: "How We Use Information",
          body: (
            <>
              <P>We may process information for the following purposes:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Responding to inquiries and service requests.</li>
                <li>Providing B2B lead generation and prospect research services.</li>
                <li>Identifying relevant businesses and professional decision-makers.</li>
                <li>Conducting targeted business email and LinkedIn outreach.</li>
                <li>Managing client relationships and partnership agreements.</li>
                <li>Scheduling meetings and coordinating business communications.</li>
                <li>Improving our website, services, and operational performance.</li>
                <li>Maintaining security, preventing misuse, and detecting unauthorized activities.</li>
                <li>Meeting applicable legal, contractual, and regulatory obligations.</li>
              </ul>
              <P>We do not use personal information for purposes that are incompatible with the purposes explained in this Policy without an appropriate legal basis.</P>
            </>
          ),
        },
        {
          id: "b2b-outreach",
          title: "B2B Prospect Research and Outreach",
          body: (
            <>
              <P>RDX provides business-to-business prospect research, lead generation, personalized outreach, and appointment-setting services.</P>
              <P>As part of these services, we may process relevant professional information, including business contact details, job titles, company information, and publicly available professional profiles.</P>
              <P>We may use professional databases, company websites, LinkedIn, and other authorized research tools to identify potential business contacts.</P>
              <P>Our outreach activities are intended to be relevant to the recipient’s professional role and business interests. We take reasonable steps to ensure that information is relevant, accurate, and used in accordance with applicable privacy and electronic marketing laws.</P>
              <P>Recipients may object to or opt out of marketing communications at any time.</P>
            </>
          ),
        },
        {
          id: "legal-basis",
          title: "Legal Basis for Processing",
          body: (
            <>
              <P>Where applicable data protection laws require a lawful basis, we may rely on one or more of the following:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li><strong>Consent:</strong> Where an individual has freely provided permission for a specific processing activity.</li>
                <li><strong>Legitimate Interests:</strong> Where processing is necessary for legitimate business activities, provided those interests do not override the individual’s rights and freedoms.</li>
                <li><strong>Contractual Necessity:</strong> Where processing is necessary to provide requested services or fulfill contractual obligations.</li>
                <li><strong>Legal Obligations:</strong> Where processing is required to comply with applicable laws and regulations.</li>
              </ul>
              <P>For direct marketing and electronic communications, we will also comply with applicable consent, transparency, and opt-out requirements. A lawful basis for processing personal data does not automatically authorize every marketing communication.</P>
            </>
          ),
        },
        {
          id: "sharing",
          title: "Data Sharing and Disclosure",
          body: (
            <>
              <P><strong>We do not sell personal information to third parties.</strong></P>
              <P>Information may be shared with trusted service providers and business partners when reasonably necessary to operate our business and deliver our services.</P>
              <P>These may include:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Business intelligence and prospect research platforms.</li>
                <li>Email communication and outreach providers.</li>
                <li>Customer relationship management systems.</li>
                <li>Cloud hosting and data storage providers.</li>
                <li>Website analytics and security providers.</li>
                <li>AI-assisted research and productivity services.</li>
              </ul>
              <P>Where appropriate, we require service providers to implement suitable confidentiality, security, and data protection safeguards.</P>
              <P>We may also disclose information when legally required, to protect our rights, or to prevent fraud, security incidents, or unlawful activities.</P>
            </>
          ),
        },
        {
          id: "ai-tools",
          title: "AI Tools and Automated Processing",
          body: (
            <>
              <P>RDX may use AI-assisted tools and software to support research, data organization, prospect qualification, communication preparation, and operational workflows.</P>
              <P>AI tools may process business and professional information to assist our services.</P>
              <P>We take reasonable steps to review relevant outputs and reduce inaccurate or misleading information. We do not intend to make solely automated decisions producing legal or similarly significant effects on individuals without appropriate safeguards where required by law.</P>
              <P>Information submitted to third-party AI providers may be subject to their respective privacy and data processing terms.</P>
            </>
          ),
        },
        {
          id: "security",
          title: "Data Security and Protection",
          body: (
            <>
              <P>We take reasonable technical and organizational measures to protect information against unauthorized access, alteration, disclosure, loss, destruction, and misuse.</P>
              <P>Depending on the nature of the information and our operational requirements, these measures may include:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Access restrictions and role-based permissions.</li>
                <li>Secure authentication and account protection.</li>
                <li>Encryption in transit and, where appropriate, at rest.</li>
                <li>Secure hosting and storage practices.</li>
                <li>Periodic access and security reviews.</li>
                <li>Confidentiality requirements for authorized personnel.</li>
                <li>Reasonable backup and recovery procedures.</li>
              </ul>
              <P>No method of internet transmission or electronic storage can be guaranteed to be completely secure. However, we work to maintain appropriate safeguards and address security risks responsibly.</P>
            </>
          ),
        },
        {
          id: "retention",
          title: "Data Retention",
          body: (
            <>
              <P>We retain personal information only for as long as reasonably necessary to fulfill the purposes for which it was collected, including service delivery, business administration, contractual requirements, and legal obligations.</P>
              <P>Retention periods may vary depending on the type of information, its purpose, and applicable legal requirements.</P>
              <P>When information is no longer required, we take reasonable steps to securely delete, anonymize, or otherwise dispose of it.</P>
            </>
          ),
        },
        {
          id: "international-transfers",
          title: "International Data Transfers",
          body: (
            <>
              <P>RDX may work with clients, service providers, and business partners located in different countries.</P>
              <P>As a result, information may be processed or transferred internationally, including to countries outside the country where it was originally collected.</P>
              <P>Where applicable, we take reasonable steps to ensure that international transfers comply with relevant data protection laws and are supported by appropriate safeguards, such as approved contractual protections or other legally recognized transfer mechanisms.</P>
            </>
          ),
        },
        {
          id: "your-rights",
          title: "Your Privacy Rights",
          body: (
            <>
              <P>Depending on your location and applicable law, you may have the right to:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Request access to your personal information.</li>
                <li>Request correction of inaccurate or incomplete information.</li>
                <li>Request deletion of personal information.</li>
                <li>Request restriction of certain processing activities.</li>
                <li>Object to processing based on legitimate interests.</li>
                <li>Withdraw consent where processing relies on consent.</li>
                <li>Request data portability where applicable.</li>
                <li>Object to direct marketing at any time.</li>
                <li>Lodge a complaint with the relevant data protection authority.</li>
              </ul>
              <P>We may need to verify your identity before responding to certain requests. Some rights are subject to legal exceptions and limitations.</P>
            </>
          ),
        },
        {
          id: "opt-out",
          title: "Marketing Communications and Opt-Out",
          body: (
            <>
              <P>We respect the right of individuals to control their business communications.</P>
              <P>You may opt out of marketing emails or request that your professional contact information no longer be used for direct marketing by contacting us.</P>
              <P>Where applicable, we maintain suppression records to ensure that opt-out requests are respected and that individuals are not unintentionally contacted again.</P>
              <P>Opting out of marketing communications does not affect essential service-related or legally required communications.</P>
            </>
          ),
        },
        {
          id: "cookies",
          title: "Cookies and Tracking Technologies",
          body: (
            <>
              <P>Our website may use cookies and similar technologies to support essential functionality, improve website performance, and understand visitor interactions.</P>
              <P>Non-essential analytics or marketing cookies will be used only where permitted and with consent where required by applicable law.</P>
              <P>For additional information, please review our separate <a href="/cookie-policy" className="text-accent underline">Cookie Policy</a>.</P>
            </>
          ),
        },
        {
          id: "third-party",
          title: "Third-Party Websites and Services",
          body: (
            <>
              <P>Our website may contain links to external websites, platforms, and services.</P>
              <P>RDX does not control the privacy practices, security measures, or content of third-party websites. Visitors are encouraged to review the privacy policies of external services before providing personal information.</P>
            </>
          ),
        },
        {
          id: "children",
          title: "Children’s Privacy",
          body: (
            <>
              <P>RDX’s services are designed for businesses and professional audiences and are not directed toward children.</P>
              <P>We do not knowingly collect personal information from children in violation of applicable laws. If we become aware that such information has been collected inappropriately, we will take reasonable steps to address and delete it where required.</P>
            </>
          ),
        },
        {
          id: "breach",
          title: "Data Breach and Security Incidents",
          body: (
            <>
              <P>If a personal data breach occurs, we will take reasonable steps to investigate, contain, and mitigate the incident.</P>
              <P>Where applicable, we will notify affected individuals and relevant regulatory authorities in accordance with the timelines and requirements established by applicable data protection laws.</P>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changes to This Privacy Policy",
          body: (
            <>
              <P>We may update this Privacy Policy periodically to reflect changes in our services, business practices, technology, or legal requirements.</P>
              <P>Any revised version will be published on this page with an updated revision date. We encourage visitors and clients to review this Policy periodically.</P>
            </>
          ),
        },
        {
          id: "contact",
          title: "Contact Information",
          body: (
            <>
              <P>For privacy questions, data access requests, correction requests, deletion requests, or marketing opt-out requests, please contact us:</P>
              <P>
                <strong>{e.entityName}</strong>
                <br />
                Address: {e.registeredAddress}
                <br />
                Email: <a href={`mailto:${e.contactEmail}`} className="text-accent underline">{e.contactEmail}</a>
                <br />
                Website: <a href={e.websiteUrl} className="text-accent underline">{e.websiteUrl}</a>
              </P>
              <P>We will make reasonable efforts to review and respond to privacy-related requests within the timeframes required by applicable law.</P>
            </>
          ),
        },
      ]}
    />
  );
}
