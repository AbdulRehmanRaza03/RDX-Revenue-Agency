import type { Metadata } from "next";
import { LegalPage, P } from "@/components/seo/LegalPage";
import { legalConfig } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions for RDX Revenue Agency's B2B lead generation, prospect research, email and LinkedIn outreach, and appointment-setting services.",
  alternates: { canonical: "/terms-and-conditions" },
  robots: { index: false, follow: true },
};

export default function TermsAndConditionsPage() {
  const e = legalConfig;

  return (
    <LegalPage
      title="Terms & Conditions"
      intro={`Welcome to ${e.entityName} (${e.entityFullForm}). These Terms & Conditions govern your access to and use of our website, services, and business engagements. By accessing our website, submitting an inquiry, or engaging our services, you acknowledge that you have read and understood these Terms.`}
      sections={[
        {
          id: "introduction",
          title: "Introduction",
          body: (
            <>
              <P>Welcome to {e.entityName} (“RDX”, “we”, “our”, or “us”).</P>
              <P>These Terms &amp; Conditions govern your access to and use of our website, services, and business engagements.</P>
              <P>{e.entityName} ({e.entityFullForm}) provides professional B2B lead generation, prospect research, targeted outreach, LinkedIn outreach, email campaign management, and appointment-setting services.</P>
              <P>By accessing our website, submitting an inquiry, or engaging our services, you acknowledge that you have read and understood these Terms &amp; Conditions.</P>
            </>
          ),
        },
        {
          id: "definitions",
          title: "Definitions",
          body: (
            <>
              <P>For the purposes of these Terms:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li><strong>Agency:</strong> Refers to {e.entityName}.</li>
                <li><strong>Client:</strong> Any individual, company, or organization engaging RDX for business services.</li>
                <li><strong>Services:</strong> Includes prospect research, lead generation, email outreach, LinkedIn outreach, appointment setting, and related business development activities.</li>
                <li><strong>Prospect:</strong> A potential customer or business identified through research and outreach.</li>
                <li><strong>Qualified Lead:</strong> A prospect that meets mutually agreed qualification criteria.</li>
                <li><strong>Qualified Meeting:</strong> A scheduled business discussion with a prospect who meets agreed qualification requirements.</li>
                <li><strong>Commission:</strong> A performance-based payment agreed upon for successfully generated business opportunities or closed deals.</li>
              </ul>
            </>
          ),
        },
        {
          id: "scope-of-services",
          title: "Scope of Services",
          body: (
            <>
              <P>RDX provides B2B business development and lead generation services, which may include:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Targeted market and industry research.</li>
                <li>Ideal Customer Profile (ICP) identification.</li>
                <li>Verified business prospect database development.</li>
                <li>Decision-maker identification and contact research.</li>
                <li>Personalized cold email outreach.</li>
                <li>LinkedIn prospecting and professional outreach.</li>
                <li>Follow-up communication and prospect engagement.</li>
                <li>Qualified appointment scheduling.</li>
                <li>Campaign monitoring and performance reporting.</li>
              </ul>
              <P>The exact scope of services will depend on the individual agreement between RDX and the client.</P>
            </>
          ),
        },
        {
          id: "client-responsibilities",
          title: "Client Responsibilities",
          body: (
            <>
              <P>Clients agree to provide accurate, complete, and relevant business information required for service delivery.</P>
              <P>This may include:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Company information and service descriptions.</li>
                <li>Target industries, geographic markets, and company sizes.</li>
                <li>Ideal Customer Profile and decision-maker requirements.</li>
                <li>Minimum project budgets and qualification criteria.</li>
                <li>Relevant portfolio, case studies, and business credentials.</li>
                <li>Timely responses to prospect inquiries and scheduled meetings.</li>
              </ul>
              <P>Clients are responsible for ensuring that their products, services, claims, and promotional materials are lawful and accurate.</P>
            </>
          ),
        },
        {
          id: "service-agreements",
          title: "Service Agreements and Engagement Terms",
          body: (
            <>
              <P>Specific service arrangements may be established through written proposals, contracts, email confirmations, or other mutually accepted written agreements.</P>
              <P>Individual agreements may define:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Deliverables and campaign scope.</li>
                <li>Service duration and milestones.</li>
                <li>Pricing and payment arrangements.</li>
                <li>Commission percentages and calculation methods.</li>
                <li>Client and agency responsibilities.</li>
                <li>Reporting requirements.</li>
                <li>Termination and renewal conditions.</li>
              </ul>
              <P>If an individual written agreement conflicts with these general website terms, the specific agreement will govern that engagement to the extent of the conflict.</P>
            </>
          ),
        },
        {
          id: "pilot-program",
          title: "30-Day Pilot Program",
          body: (
            <>
              <P>RDX may offer a 30-day pilot program to evaluate a potential business partnership or demonstrate its services.</P>
              <P><strong>Note:</strong> RDX&apos;s published 30-Day Pilot is a <strong>paid engagement</strong> (as listed on our Pricing page), not a free trial, and begins on the agreed campaign start date.</P>
              <P>Unless otherwise agreed in writing:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>The pilot duration will be 30 calendar days.</li>
                <li>Deliverables and target markets will be mutually agreed upon.</li>
                <li>Both parties will cooperate to support campaign execution.</li>
                <li>Performance will be reviewed based on research, outreach activity, prospect engagement, and qualified opportunities.</li>
                <li>Any commission or performance-based payment will follow the separately agreed written terms.</li>
              </ul>
              <P>A pilot does not automatically establish a permanent partnership or guarantee future business.</P>
            </>
          ),
        },
        {
          id: "commission",
          title: "Commission and Performance-Based Compensation",
          body: (
            <>
              <P>Certain engagements may operate under a commission-based partnership model.</P>
              <P>Commission arrangements must be agreed upon in writing before the relevant activities begin.</P>
              <P>The agreement should clearly specify:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Applicable commission percentage.</li>
                <li>Whether commission is calculated on collected project revenue or another agreed basis.</li>
                <li>Which prospects and clients qualify for commission attribution.</li>
                <li>Payment deadlines and settlement procedures.</li>
                <li>Treatment of refunds, cancellations, taxes, and third-party expenses.</li>
                <li>Commission eligibility for repeat business or additional projects.</li>
              </ul>
              <P>Unless explicitly agreed otherwise, commission is not automatically payable on prospects or transactions unrelated to RDX&apos;s documented introduction or contribution.</P>
            </>
          ),
        },
        {
          id: "payments",
          title: "Payments and Invoicing",
          body: (
            <>
              <P>All service fees, commissions, and other applicable payments will follow the payment terms agreed upon between RDX and the client.</P>
              <P>Clients agree to make payments within the specified contractual deadlines.</P>
              <P>Any applicable taxes, bank charges, transaction fees, or currency conversion costs will be handled according to the relevant agreement and applicable law.</P>
              <P>Disputed invoices should be communicated promptly with supporting details.</P>
            </>
          ),
        },
        {
          id: "no-guarantee",
          title: "No Guarantee of Business Results",
          body: (
            <>
              <P>RDX uses research-driven strategies and professional outreach practices to generate business opportunities.</P>
              <P>However, we do not guarantee:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>A specific number of sales or closed deals.</li>
                <li>Guaranteed revenue or financial returns.</li>
                <li>A fixed conversion or response rate.</li>
                <li>Prospect acceptance or meeting attendance.</li>
                <li>A specific number of qualified meetings.</li>
                <li>The final purchasing decisions of prospects.</li>
              </ul>
              <P>Results may vary depending on market conditions, service competitiveness, pricing, client responsiveness, prospect demand, and other factors outside our reasonable control.</P>
            </>
          ),
        },
        {
          id: "lead-quality",
          title: "Lead Quality and Qualification",
          body: (
            <>
              <P>RDX aims to identify prospects according to the target market, industry, company size, decision-maker role, and qualification criteria agreed upon with the client.</P>
              <P>A researched contact or verified business record does not automatically represent an active buyer or confirmed purchasing opportunity.</P>
              <P>Lead qualification standards should be established before campaign execution to maintain transparency and realistic expectations.</P>
            </>
          ),
        },
        {
          id: "outreach-compliance",
          title: "Outreach and Communication Compliance",
          body: (
            <>
              <P>RDX aims to conduct professional and relevant B2B outreach.</P>
              <P>Our activities may involve email, LinkedIn, and other authorized business communication channels.</P>
              <P>All outreach activities must comply with applicable privacy, electronic marketing, anti-spam, and platform requirements. See our <a href="/acceptable-use-and-anti-spam" className="text-accent underline">Acceptable Use &amp; Anti-Spam Policy</a>.</P>
              <P>Clients must not request or encourage unlawful, misleading, deceptive, or unauthorized communication practices.</P>
              <P>RDX may suspend activities that present legal, reputational, or platform-compliance risks.</P>
            </>
          ),
        },
        {
          id: "data-accuracy",
          title: "Data Accuracy and Third-Party Information",
          body: (
            <>
              <P>RDX makes reasonable efforts to research, verify, and maintain relevant business contact information.</P>
              <P>However, business databases, public records, and third-party platforms may contain outdated, incomplete, or inaccurate information.</P>
              <P>RDX does not guarantee the permanent accuracy or availability of information obtained from external sources.</P>
              <P>Clients are responsible for independently assessing the suitability of prospects before entering into commercial arrangements.</P>
            </>
          ),
        },
        {
          id: "confidentiality",
          title: "Confidentiality and Non-Disclosure",
          body: (
            <>
              <P>Both RDX and its clients agree to handle confidential business information responsibly.</P>
              <P>Confidential information may include:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Business strategies and internal processes.</li>
                <li>Prospect databases and contact information.</li>
                <li>Pricing and commission arrangements.</li>
                <li>Sales opportunities and client information.</li>
                <li>Commercial proposals and partnership documents.</li>
              </ul>
              <P>Neither party should disclose confidential information to unauthorized third parties without permission, except where disclosure is legally required.</P>
              <P>Where necessary, the parties may execute a separate Non-Disclosure Agreement (NDA).</P>
            </>
          ),
        },
        {
          id: "intellectual-property",
          title: "Intellectual Property Rights",
          body: (
            <>
              <P>All original website content, branding, logos, designs, written materials, and proprietary business assets belonging to RDX remain the property of RDX or their respective rights holders.</P>
              <P>Clients retain ownership of their pre-existing intellectual property and materials supplied to RDX.</P>
              <P>Any ownership or usage rights relating to custom deliverables, prospect databases, campaign materials, or other work products will be governed by the applicable service agreement.</P>
              <P>No party may use the other party&apos;s trademarks, logos, or proprietary materials without appropriate authorization.</P>
            </>
          ),
        },
        {
          id: "third-party-platforms",
          title: "Third-Party Platforms and Services",
          body: (
            <>
              <P>RDX may rely on external platforms and technologies to support its operations, including:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Business intelligence platforms.</li>
                <li>LinkedIn and professional networking services.</li>
                <li>Email delivery and communication providers.</li>
                <li>AI-assisted research and productivity tools.</li>
                <li>Cloud hosting, storage, and analytics providers.</li>
              </ul>
              <P>These platforms operate independently and are subject to their own terms, privacy policies, and technical limitations.</P>
              <P>RDX is not responsible for third-party outages, account restrictions, service interruptions, policy changes, or technical failures beyond its reasonable control.</P>
            </>
          ),
        },
        {
          id: "liability",
          title: "Limitation of Liability",
          body: (
            <>
              <P>To the maximum extent permitted by applicable law, RDX will not be liable for indirect, incidental, special, or consequential losses arising from the use of its website or services.</P>
              <P>RDX is not responsible for:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Lost business opportunities resulting from prospect decisions.</li>
                <li>Client sales performance or commercial negotiations.</li>
                <li>Third-party platform restrictions or service failures.</li>
                <li>Inaccurate information originating from external sources.</li>
                <li>Business losses caused by inaccurate information or instructions supplied by the client.</li>
              </ul>
              <P>Nothing in these Terms excludes or limits liability where such exclusion or limitation is prohibited by applicable law.</P>
            </>
          ),
        },
        {
          id: "suspension-termination",
          title: "Suspension and Termination",
          body: (
            <>
              <P>RDX reserves the right to suspend or terminate services where:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>A client breaches these Terms or an applicable agreement.</li>
                <li>Services are requested for unlawful or deceptive purposes.</li>
                <li>Required payments remain overdue.</li>
                <li>A client engages in abusive, fraudulent, or harmful conduct.</li>
                <li>Continuing the engagement creates significant legal or security risks.</li>
              </ul>
              <P>Either party may terminate an engagement according to the applicable written agreement.</P>
              <P>Any outstanding payment obligations, accrued commissions, and confidentiality responsibilities will remain subject to the agreed contractual terms and applicable law.</P>
            </>
          ),
        },
        {
          id: "website-use",
          title: "Website Availability and Acceptable Use",
          body: (
            <>
              <P>We aim to maintain a functional and accessible website but do not guarantee uninterrupted availability.</P>
              <P>Visitors agree not to:</P>
              <ul className="list-disc pl-6 flex flex-col gap-1.5">
                <li>Attempt unauthorized access to our systems.</li>
                <li>Introduce malicious software or harmful code.</li>
                <li>Interfere with website functionality.</li>
                <li>Copy or misuse website content without permission.</li>
                <li>Use our website for unlawful or fraudulent activities.</li>
              </ul>
              <P>We may modify, suspend, or discontinue website features when reasonably necessary.</P>
            </>
          ),
        },
        {
          id: "indemnification",
          title: "Indemnification",
          body: (
            <>
              <P>To the extent permitted by applicable law, clients agree to take responsibility for claims, losses, or liabilities arising from their unlawful instructions, misleading business representations, misuse of services, or breach of their contractual obligations.</P>
              <P>This provision does not remove any legal responsibility that cannot lawfully be excluded.</P>
            </>
          ),
        },
        {
          id: "force-majeure",
          title: "Force Majeure",
          body: (
            <>
              <P>Neither party will be held responsible for delays or failures caused by circumstances reasonably beyond its control, including natural disasters, major network failures, government restrictions, cyber incidents, infrastructure disruptions, or other unforeseen events.</P>
              <P>The affected party should notify the other party within a reasonable period and take reasonable steps to minimize the impact.</P>
            </>
          ),
        },
        {
          id: "privacy",
          title: "Privacy and Data Protection",
          body: (
            <>
              <P>Use of our website and services is also subject to our <a href="/privacy-policy" className="text-accent underline">Privacy Policy</a> and <a href="/cookie-policy" className="text-accent underline">Cookie Policy</a>.</P>
              <P>Both parties are expected to comply with applicable data protection requirements when collecting, accessing, sharing, or processing personal information.</P>
              <P>Additional data processing obligations may be established through a separate Data Processing Agreement where appropriate.</P>
            </>
          ),
        },
        {
          id: "governing-law",
          title: "Governing Law and Dispute Resolution",
          body: (
            <>
              <P>These Terms and individual service arrangements will be interpreted according to {e.governingLaw}.</P>
              <P>The parties should first attempt to resolve disputes through good-faith communication and mutual discussion.</P>
              <P>Where a dispute cannot be resolved informally, the applicable agreement and relevant legal procedures will govern its resolution.</P>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changes to These Terms",
          body: (
            <>
              <P>RDX may revise these Terms &amp; Conditions to reflect changes in services, operational practices, or legal requirements.</P>
              <P>Updated terms will be published on this page with a revised effective date.</P>
              <P>Continued website use after publication of updated terms will be subject to applicable notice and consent requirements.</P>
            </>
          ),
        },
        {
          id: "contact",
          title: "Contact Information",
          body: (
            <>
              <P>For questions, contractual inquiries, or clarification regarding these Terms &amp; Conditions, please contact:</P>
              <P>
                <strong>{e.entityName}</strong>
                <br />
                Business Name: {e.entityFullForm}
                <br />
                Email: <a href={`mailto:${e.contactEmail}`} className="text-accent underline">{e.contactEmail}</a>
                <br />
                Address: {e.registeredAddress}
                <br />
                Website: <a href={e.websiteUrl} className="text-accent underline">{e.websiteUrl}</a>
              </P>
            </>
          ),
        },
      ]}
    />
  );
}
