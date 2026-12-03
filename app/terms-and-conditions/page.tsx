import type { Metadata } from "next";
import { LegalPage, P } from "@/components/seo/LegalPage";
import { legalConfig, legalTools } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions for RDX Revenue Agency's B2B lead generation and cold outreach services, including pilot, monthly packages, and partnership models.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsAndConditionsPage() {
  const e = legalConfig;
  const tools = legalTools;

  return (
    <LegalPage
      title="Terms & Conditions"
      intro="These Terms & Conditions govern use of the RDX Revenue Agency website and act as the baseline for our B2B lead generation, prospect research, and cold email outreach services. A signed Order Form, Statement of Work (SOW), or Master Services Agreement prevails over these Terms where they conflict."
      sections={[
        {
          id: "introduction",
          title: "Introduction, parties, and definitions",
          body: (
            <>
              <P>These Terms are between <strong>{e.entityName}</strong> (&quot;RDX&quot;, &quot;we&quot;, &quot;us&quot;) and the business or individual using the website or engaging our services (&quot;Client&quot;, &quot;you&quot;).</P>
              <P>The following defined terms apply throughout these Terms:</P>
              <ul className="ml-5 list-disc flex flex-col gap-1">
                <li><strong>Services</strong> — B2B prospect research, cold email outreach, LinkedIn lead generation, follow-ups, lead qualification, appointment setting, and reporting.</li>
                <li><strong>Pilot</strong> — the 30-Day Pilot, a paid engagement.</li>
                <li><strong>Monthly Package</strong> — the Growth or Scale monthly engagement.</li>
                <li><strong>Commission Engagement</strong> — a performance-linked engagement under a separate written agreement.</li>
                <li><strong>Agency Partnership</strong> — white-label or referral partnership under a separate written agreement.</li>
                <li><strong>Prospect Data</strong> — business contact and company information processed as part of outreach.</li>
                <li><strong>Client Data</strong> — information and content you provide to us.</li>
                <li><strong>Campaign</strong> — a defined outreach engagement.</li>
                <li><strong>Order Form / SOW</strong> — the written document describing the specific scope, fees, and deliverables for an engagement.</li>
              </ul>
            </>
          ),
        },
        {
          id: "scope-and-precedence",
          title: "Scope and order of precedence",
          body: (
            <>
              <P>These Terms apply to the website and act as a baseline for the Services. In the event of any conflict, the following order of precedence applies: (a) a signed Master Services Agreement, (b) a signed Order Form or SOW, (c) these Terms.</P>
              <P>An engagement starts only after the applicable agreement, payment, and onboarding requirements are completed.</P>
            </>
          ),
        },
        {
          id: "services",
          title: "Services",
          body: (
            <>
              <P>RDX provides B2B prospect research, cold email outreach, LinkedIn lead generation, follow-ups, lead qualification, appointment setting, and reporting.</P>
              <P>Deliverables are research and outreach activity, not outcomes. Unless separately agreed in writing, RDX does not guarantee a number of replies, qualified leads, meetings, sales, customers, or revenue.</P>
            </>
          ),
        },
        {
          id: "offerings",
          title: "Offerings",
          body: (
            <>
              <P><strong>30-Day Pilot</strong> — a paid engagement (not a free trial). It begins on the agreed campaign start date and is a one-time engagement.</P>
              <P><strong>Growth and Scale</strong> — monthly packages whose scope and renewal are defined in the signed agreement.</P>
              <P><strong>Commission-Based Partnership</strong> — a separate written agreement defining commission calculation, attribution, payment triggers, revenue calculations, and payment schedule. No fixed percentage is published.</P>
              <P><strong>Agency / White-Label and referral partnerships</strong> — a written agreement covering responsibilities, client ownership, confidentiality, non-circumvention, revenue sharing, and payment terms.</P>
            </>
          ),
        },
        {
          id: "fees-and-payment",
          title: "Fees and payment",
          body: (
            <>
              <P>Fees are in USD. Invoices are payable per the agreed schedule and due dates. Client is responsible for any taxes and for currency conversion or bank fees.</P>
              <P>Late payments may incur reasonable charges as set out in the applicable agreement.</P>
              <P>Third-party costs (for example, additional inboxes, software subscriptions, paid databases, or advertising) are excluded unless agreed in writing. Increases in volume or scope may require revised pricing.</P>
            </>
          ),
        },
        {
          id: "renewals-cancellation-refunds",
          title: "Renewals, cancellation, refunds",
          body: (
            <>
              <P>Monthly packages require {e.cancellationNoticeDays} days&apos; written notice to cancel.</P>
              <P>A refund request window of {e.refundRequestWindowDays} days applies. The 30-Day Pilot may be refundable, subject to the conditions defined in the signed agreement. {e.refundConditions}</P>
              <P>Work already performed and third-party costs already incurred may be deducted only if the signed agreement says so. Payment schedules are governed by the signed agreement.</P>
            </>
          ),
        },
        {
          id: "no-guarantees",
          title: "No guarantees",
          body: (
            <>
              <P>Prospect record limits are research deliverables, not guaranteed delivered emails, replies, qualified leads, meetings, sales, customers, or revenue.</P>
              <P>Meeting targets, if agreed, require written qualification criteria and defined responsibilities.</P>
            </>
          ),
        },
        {
          id: "client-responsibilities",
          title: "Client responsibilities",
          body: (
            <>
              <P>You agree to: provide accurate business information, ICP and audience details, and timely approvals of messaging; provide authorized access to domains, mailboxes, and accounts; have the lawful right to provide data and authorize outreach; accurately represent your offering; and handle replies and meetings promptly.</P>
            </>
          ),
        },
        {
          id: "authorized-infrastructure",
          title: "Authorized infrastructure and third-party platforms",
          body: (
            <>
              <P>Campaigns run only on client-authorized or agreed inboxes, domains, and tools (including {tools.email}, {tools.storage}, and where relevant, customer relationship management tools).</P>
              <P>Third-party platforms (email providers, LinkedIn, CRMs, data providers) have their own terms. RDX is not liable for platform suspension, restrictions, deliverability changes, domain reputation, or third-party outages, provided RDX acted in good faith and within the agreed scope.</P>
            </>
          ),
        },
        {
          id: "compliance",
          title: "Compliance and acceptable use",
          body: (
            <>
              <P>Both parties must follow applicable anti-spam, privacy, and data-protection laws (for example, CAN-SPAM, GDPR, UK GDPR, and PECR where applicable). Opt-outs and suppression requests must be honored promptly.</P>
              <P>Prohibited: unauthorized scraping, fake accounts, deceptive sender identity or subject lines, purchased or illegally obtained lists, prohibited automation, harassment, and unlawful or deceptive offers. RDX may pause or refuse campaigns that appear unlawful or risk platform bans. See our <a href="/acceptable-use-and-anti-spam" className="text-accent underline">Acceptable Use &amp; Anti-Spam Policy</a>.</P>
            </>
          ),
        },
        {
          id: "data-protection",
          title: "Data protection roles",
          body: (
            <>
              <P>RDX may act as controller or processor depending on the engagement, as defined in the applicable agreement. A Data Processing Agreement (DPA) can be provided where required.</P>
              <P>RDX operates from Pakistan, so international transfers of EU/UK personal data are addressed through appropriate safeguards set out in the applicable agreement or DPA. Sub-processors and tools are described in the Privacy Policy.</P>
              <P>On termination, retention, deletion, return, and access of data are handled per the applicable agreement, and the parties cooperate on breach notification as required by law.</P>
            </>
          ),
        },
        {
          id: "confidentiality",
          title: "Confidentiality",
          body: (
            <>
              <P>Each party keeps the other&apos;s confidential information — including client business information, campaign data, pricing, and methods — confidential, subject to standard exceptions (such as legally required disclosure). Confidentiality obligations survive termination for a reasonable period.</P>
            </>
          ),
        },
        {
          id: "intellectual-property",
          title: "Intellectual property",
          body: (
            <>
              <P>You own your Client Data and approved Client content. RDX retains its processes, templates, tooling, and know-how. You grant RDX a limited license to use your brand and messaging for the Services. Results and reports are licensed to you. RDX will not use your name as a reference without consent.</P>
            </>
          ),
        },
        {
          id: "agency-white-label",
          title: "Agency / white-label specifics",
          body: (
            <>
              <P>For agency and white-label engagements, both parties keep each other&apos;s end-clients confidential, respect client ownership, and agree to reasonable non-circumvention and non-solicitation obligations. No public attribution unless agreed.</P>
            </>
          ),
        },
        {
          id: "disclaimer",
          title: "Disclaimer of warranties",
          body: (
            <>
              <P>To the extent permitted by law, Services are provided &quot;as is&quot; without warranty of any kind, including any warranty of results.</P>
            </>
          ),
        },
        {
          id: "limitation-of-liability",
          title: "Limitation of liability",
          body: (
            <>
              <P>To the maximum extent permitted by law, neither party is liable for indirect, consequential, or lost-profit damages. Each party&apos;s aggregate liability is capped at [SUGGESTED CAP: {e.liabilityCapSuggestion}] subject to carve-outs required by law and this cap being confirmed by legal counsel.</P>
            </>
          ),
        },
        {
          id: "indemnification",
          title: "Indemnification",
          body: (
            <>
              <P>You indemnify RDX for claims arising from your content, data rights, or unlawful instructions. RDX indemnifies you for its own breach of law or confidentiality. This indemnification is intended to be reasonable and mutual-leaning.</P>
            </>
          ),
        },
        {
          id: "term-and-termination",
          title: "Term and termination",
          body: (
            <>
              <P>Either party may terminate for convenience (subject to {e.cancellationNoticeDays} days&apos; written notice for monthly packages) or for cause (material breach). Provisions that by their nature should survive termination do so.</P>
            </>
          ),
        },
        {
          id: "general",
          title: "General provisions",
          body: (
            <>
              <P>RDX is an independent contractor. No partnership, agency, or employment relationship is created. Neither party may assign without consent. RDX may use subcontractors. These Terms, together with the applicable agreement, constitute the entire agreement. If a provision is unenforceable, it is severed. A waiver must be in writing. Notices may be provided by email. Electronic communications are valid.</P>
            </>
          ),
        },
        {
          id: "governing-law",
          title: "Governing law and dispute resolution",
          body: (
            <>
              <P>These Terms are governed by {e.governingLaw}.</P>
              <P>Before formal proceedings, the parties will attempt to resolve disputes through good-faith negotiation. Disputes will then be resolved by: [CHOOSE ONE: mediation / arbitration / the courts of the selected jurisdiction].</P>
            </>
          ),
        },
        {
          id: "website-use",
          title: "Website use terms",
          body: (
            <>
              <P>You may not misuse the website, attempt unauthorized access, or use it for unlawful purposes. Website content is RDX&apos;s intellectual property. Links to third parties are provided for convenience only. Website content is not advice.</P>
            </>
          ),
        },
        {
          id: "changes-and-contact",
          title: "Changes and contact",
          body: (
            <>
              <P>RDX may update these Terms from time to time, effective when posted with an updated &quot;Last updated&quot; date. Continued use of the website or Services after changes constitutes acceptance.</P>
              <P>Contact: {e.entityName}, {e.contactEmail}, {e.registeredAddress}.</P>
            </>
          ),
        },
      ]}
    />
  );
}
