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
      meta={{ effectiveDate: e.effectiveDate, lastUpdated: e.privacyLastUpdated, website: e.websiteUrl, contact: e.contactEmail }}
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
                <li>Pages visited, referring website, approximate location (country, region, city), device type, browser, operating system and screen size, collected by our own cookieless statistics (see “Website Visitor Statistics”). Visitors’ IP addresses are not stored.</li>
                <li>For the site owner’s admin sign-ins only: IP address, browser description and time of each sign-in attempt, kept for security.</li>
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
                <li>Our own first-party, cookieless website statistics.</li>
              </ul>
              <P>We do not intentionally seek sensitive personal information for routine B2B prospecting activities.</P>
            </>
          ),
        },
        {
          id: "website-analytics",
          title: "Website Visitor Statistics",
          body: (
            <>
              <P>We run our own simple statistics system to understand which pages are useful. It is hosted with our website. We also use Vercel Web Analytics, provided by our hosting company Vercel, which counts page views in aggregate without cookies and without storing IP addresses.</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li><strong>What is recorded:</strong> page address and title, referring site, campaign tags (UTM), approximate country, region and city provided by our host Vercel, device type, browser, operating system, screen width, language, time on page, and clicks on key buttons such as “Book a call”.</li>
                <li><strong>No IP addresses stored:</strong> unique visitors are counted with a one-way code made from the connection address, browser description and a secret that changes every day. It cannot be reversed and cannot follow you across days.</li>
                <li><strong>No cookies, nothing on your device:</strong> a temporary session number exists only in the page’s memory.</li>
                <li><strong>Do Not Track respected:</strong> if your browser sends this signal, nothing is recorded. Bots are ignored.</li>
                <li><strong>Purpose and legal basis:</strong> improving our website, based on our legitimate interest. The statistics are never sold, shared for advertising or combined with other data to identify you.</li>
              </ul>
            </>
          ),
        },
        {
          id: "form-submissions",
          title: "Form Submissions and Our Database",
          body: (
            <>
              <P>When you use a form on our website (contact, strategy call, growth diagnostic or opt-out), we receive the details you enter, such as your name, work email, company, role, the service you are interested in and your message, together with the page you used and the time.</P>
              <P>Each submission is emailed to us through Web3Forms and a copy is stored in our private database, hosted with our website provider (Vercel, with a Turso/libSQL database). The copy lets us reply reliably, track the status of your request and honour opt-outs.</P>
              <P>Only the site owner can read this database, through an admin dashboard protected by a password and an authenticator-app code. Every sign-in, status change, export and deletion is written to an activity log.</P>
              <P>Our legal basis is taking steps you asked for before a possible contract, and our legitimate interest in answering business enquiries. You can ask us to delete your submission at any time.</P>
            </>
          ),
        },
        {
          id: "reviews",
          title: "Client Reviews",
          body: (
            <>
              <P>Clients can leave a review on our website. We store the name, job title, company, country, rating, review text and email address they enter. The email is used only to confirm the review is genuine and is never published.</P>
              <P>A review appears on our website only after the client agrees to publication and we approve it. You can ask us to edit or remove your review at any time by writing to us.</P>
            </>
          ),
        },
        {
          id: "admin-security",
          title: "Admin Dashboard Security Records",
          body: (
            <>
              <P>To protect your data, we record each attempt to sign in to our admin dashboard: the email entered, the IP address, the browser description, the time and whether it succeeded. Repeated failures lock the sign-in for 15 minutes.</P>
              <P>These records concern the site owner and anyone trying to break in, not ordinary visitors. They are used only for security.</P>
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
              <P>We keep personal information only as long as it is needed:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li><strong>Website visitor statistics:</strong> up to 13 months, then deleted automatically.</li>
                <li><strong>Form submissions:</strong> while we are talking with you or working together, and then for up to 24 months unless the law requires longer. You can ask us to delete them sooner.</li>
                <li><strong>Opt-out (suppression) records:</strong> kept for as long as we do outreach, so that we never contact you again. We keep only what is needed for this, usually your email address or domain.</li>
                <li><strong>Admin sign-in attempts:</strong> 90 days, then deleted automatically.</li>
                <li><strong>Admin activity log:</strong> 12 months, then deleted automatically.</li>
                <li><strong>Client and contract records:</strong> as long as required for accounting and legal obligations.</li>
              </ul>
              <P>When information is no longer required, we delete or anonymise it securely.</P>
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
              <P>Public visitors receive no cookies from RDX: no advertising, tracking or analytics cookies. Our visitor statistics work without cookies.</P>
              <P>The only cookies our own code sets are strictly necessary security cookies for the site owner’s admin sign-in. A copy of a form message is kept in your browser’s local storage only if sending fails, so it can be retried.</P>
              <P>Full details are in our <a href="/cookie-policy" className="text-accent underline">Cookie Policy</a>.</P>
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
