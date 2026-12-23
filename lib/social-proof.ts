/**
 * Social proof, team, testimonial, and case-study data.
 *
 * STRICT ACCURACY RULES:
 * - No invented statistics, client names, testimonials, case-study results,
 *   or guarantees are allowed anywhere on the site.
 * - Every proof item must be explicitly marked `approved: true` before it can
 *   render publicly. A section with no approved entries is hidden entirely.
 * - Case studies additionally require a `nameUseConsent` flag, and testimonials
 *   a `writtenConsent` flag, before they are eligible for publication.
 * - Items are typed as `null`-free arrays here so entries are ready to fill in
 *   with real, verified data as it becomes available. See docs/CONTENT_TODO.md.
 */

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string | null;
  avatarInitials: string;
  /** Star rating the client gave (1–5), as given in their review. */
  rating?: number;
  /** Client's country or market, e.g. "USA". */
  location?: string;
  /** Written consent received from the named individual to publish the quote. */
  writtenConsent: boolean;
  /** Final approval to render publicly. */
  approved: boolean;
}

/**
 * Client testimonials. Empty until real, written-consent quotes are supplied.
 * The homepage and /testimonials page hide themselves while this is empty.
 */
export const testimonials: Testimonial[] = [];

/* ------------------------------------------------------------------ */
/* Case studies                                                        */
/* ------------------------------------------------------------------ */

export interface CaseStudySection {
  title: string;
  body: string;
  points?: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  industry: string;
  summary: string;
  challenge: string;
  approach: string;
  result: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
  date: string;
  image: string | null;
  /** Optional richer detail used by the case-study page. */
  client?: string;
  markets?: string[];
  services?: string[];
  challenges?: CaseStudySection[];
  phases?: CaseStudySection[];
  outcomes?: CaseStudySection[];
  impact?: string[];
  takeaway?: string;
  /** Consent received to use the client's anonymized details in a named study. */
  nameUseConsent: boolean;
  /** Final approval to render publicly. */
  approved: boolean;
}

/**
 * Detailed B2B case studies. Client names are withheld; details are
 * anonymized with the client's agreement.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "software-development-company-usa-uk-lead-generation",
    title: "Building a targeted B2B lead generation system for a software development company",
    client: "Software development company (name withheld)",
    industry: "Software Development & IT Services",
    markets: ["United States", "United Kingdom"],
    services: [
      "Targeted B2B lead generation",
      "Ideal customer profile research",
      "Company and industry research",
      "Decision-maker identification",
      "Business email research",
      "LinkedIn prospecting",
      "Lead database development",
      "Personalized cold email outreach",
      "Outbound campaign support",
    ],
    summary:
      "A software development company wanted new clients in the US and UK but could not reliably find relevant businesses or reach the people who make buying decisions. RDX built a targeted research and outreach workflow — from ICP definition to a structured decision-maker database and personalized outreach.",
    challenge:
      "Reaching the right businesses and connecting with decision-makers in international markets was the company's main obstacle to new business.",
    approach:
      "A five-phase workflow: target market identification, targeted prospect research, decision-maker identification, contact research and database development, and personalized outreach.",
    result:
      "A repeatable prospecting workflow, an organized decision-maker database, and new conversations with potential customers in the US and UK.",
    challenges: [
      {
        title: "Finding the right audience",
        body: "Identifying businesses that genuinely matched its services was time-consuming. General prospect lists were not enough — the company needed businesses with relevant technology requirements.",
      },
      {
        title: "Reaching decision-makers",
        body: "Founders, CEOs and other decision-makers were hard to find. Writing to general company inboxes rarely reached the people who decide.",
      },
      {
        title: "Unstructured prospect research",
        body: "Manual research across different platforms made it difficult to keep prospect information consistent and organized.",
      },
      {
        title: "Limited outbound opportunities",
        body: "Without a structured prospecting strategy, the company was missing opportunities to start conversations in its target markets.",
      },
    ],
    phases: [
      {
        title: "Target market identification",
        body: "We started by understanding the company's services, ideal customer profile and target audience, which narrowed research to the businesses most relevant to its offer.",
        points: [
          "Software companies and technology businesses",
          "Small and medium-sized enterprises",
          "Companies of roughly 10–100 employees",
          "Businesses operating in the USA and UK",
          "Organizations with likely software development and IT needs",
        ],
      },
      {
        title: "Targeted prospect research",
        body: "We researched businesses using professional prospecting platforms, business directories and LinkedIn, evaluating each one on relevance, industry, location and business fit. The aim was not to collect company names, but to find businesses that could realistically become customers.",
      },
      {
        title: "Decision-maker identification",
        body: "For every relevant business we identified the people responsible for buying decisions — and left out unrelated employee contacts.",
        points: [
          "Founders and co-founders",
          "Chief executive officers",
          "Managing directors",
          "Business development managers",
          "Technology decision-makers",
        ],
      },
      {
        title: "Contact research & database development",
        body: "All research was organized into a structured prospect database the company's sales team could use straight away.",
        points: [
          "Company name, website and industry",
          "Company location and size",
          "Decision-maker name and designation",
          "LinkedIn profile",
          "Available business email address",
        ],
      },
      {
        title: "Personalized outreach",
        body: "With the database in place, we built outreach around each prospect's business and the specific value the company could offer — instead of generic messages — to start meaningful conversations and create opportunities for meetings.",
      },
    ],
    outcomes: [
      {
        title: "More relevant prospects",
        body: "Research focused on businesses matching the company's target industries, locations and company-size requirements.",
      },
      {
        title: "Better access to decision-makers",
        body: "The process identified the business contacts responsible for important buying decisions.",
      },
      {
        title: "An organized prospect database",
        body: "The company received structured prospect information to support its ongoing sales and outreach.",
      },
      {
        title: "A structured outbound process",
        body: "Prospect research, contact identification and personalized outreach now follow a systematic, repeatable workflow.",
      },
      {
        title: "New business development opportunities",
        body: "Targeted outreach opened conversations with potential customers in international markets.",
      },
    ],
    impact: [
      "The biggest value of the engagement was a repeatable prospecting workflow, replacing random contact collection and unstructured outreach.",
      "By combining targeted research, decision-maker identification and personalized communication, RDX gave the company a foundation for focused B2B business development.",
      "The team now spends less time searching for potential customers and more time in relevant business conversations.",
    ],
    takeaway:
      "Successful B2B lead generation is not about collecting thousands of random contacts. It is about identifying the right businesses, understanding their needs and reaching the people who can make decisions.",
    deliverables: [
      "Ideal customer profile and target market definition",
      "Researched list of relevant US and UK businesses",
      "Decision-maker contacts with designation and LinkedIn profile",
      "Structured prospect database",
      "Personalized outreach messaging",
    ],
    metrics: [],
    date: "2026",
    image: "/images/case-software-usa-uk.webp",
    nameUseConsent: true,
    approved: true,
  },
];

/* ------------------------------------------------------------------ */
/* Team                                                                */
/* ------------------------------------------------------------------ */

export interface TeamMember {
  name: string;
  role: string;
  department: string;
  bio: string;
  initials: string;
  expertise: string;
  responsibilities: string[];
  isFounder?: boolean;
  /** Path to a team photo under /public. Null = neutral placeholder. */
  photoUrl?: string | null;
}

/**
 * Core agency team members. Only real people with honest, neutral descriptions
 * are listed. No invented bios, credentials, or experience.
 */
export const teamMembers: TeamMember[] = [
  {
    name: "Abdul Rehman Raza",
    role: "Founder & Lead Outbound Strategist",
    department: "Executive Leadership",
    bio: "Leads overall agency strategy, outbound system architecture, ICP positioning, and client growth roadmaps across B2B SaaS and technology accounts.",
    initials: "AR",
    expertise: "Outbound Architecture & Growth Strategy",
    responsibilities: [
      "Client ICP strategy & commercial positioning",
      "End-to-end outbound system design",
      "Executive onboarding & campaign oversight",
    ],
    isFounder: true,
    photoUrl: "/images/founder-abdul-rehman-raza.jpg",
  },
  {
    name: "Danish Akram",
    role: "Head of Outbound Infrastructure & Deliverability",
    department: "Technical Operations",
    bio: "Engineers isolated sending infrastructure, DNS authentication (SPF, DKIM, DMARC), and domain warm-up systems to protect client sender reputation.",
    initials: "DA",
    expertise: "DNS Security & Inbox Deliverability",
    responsibilities: [
      "Secondary domain & mailbox provisioning",
      "SPF, DKIM & DMARC technical alignment",
      "Warm-up & inbox placement monitoring",
    ],
    photoUrl: null,
  },
  {
    name: "Ayesha Sikandar",
    role: "Campaign Operations & Sequence Manager",
    department: "Campaign Execution",
    bio: "Manages daily campaign scheduling, sending volume caps, inbox rotation, and rapid positive-reply triage across active client accounts.",
    initials: "AS",
    expertise: "Daily Sequencing & Inbox Management",
    responsibilities: [
      "Daily sending cadence & volume control",
      "Reply sentiment classification",
      "Hot-lead routing & calendar handoff",
    ],
    photoUrl: null,
  },
  {
    name: "Bisma Asif",
    role: "Client Success & Pipeline Reporting Lead",
    department: "Client Success & Analytics",
    bio: "Delivers transparent weekly performance reports, tracks meeting conversion KPIs, and coordinates strategy iterations with clients.",
    initials: "BA",
    expertise: "KPI Analytics & Client Reporting",
    responsibilities: [
      "Weekly pipeline & reply reporting",
      "Client communication & strategy syncs",
      "Campaign iteration & conversion analysis",
    ],
    photoUrl: null,
  },
  {
    name: "Taha Asif",
    role: "Meetings Handler & Deal Closer",
    department: "Sales & Account Handoff",
    bio: "Handles booked meetings and closes deals with interested prospects.",
    initials: "TA",
    expertise: "Meeting Handling & Deal Closing",
    responsibilities: [
      "Managing and running booked prospect meetings",
      "Advancing interested prospects toward signed deals",
      "Coordinating handoffs with delivery teams",
    ],
    photoUrl: null,
  },
];

/* ------------------------------------------------------------------ */
/* Why choose RDX (neutral, defensible differentiation)                */
/* ------------------------------------------------------------------ */

export const whyChooseRdX = [
  {
    title: "Research-first, not blast-first",
    description:
      "We start every campaign with a defined ICP and verified data. Generic mass outreach harms domain deliverability and produces negligible response.",
  },
  {
    title: "Decision-maker precision",
    description:
      "We identify the actual decision-makers and budget holders — not generic info@ or sales@ inboxes scraped from bulk directories.",
  },
  {
    title: "Transparent reporting",
    description:
      "You receive clear, honest numbers and weekly insights. No hidden metrics or inflated deliverables.",
  },
  {
    title: "No long-term lock-in",
    description:
      "Start with a focused 30-day pilot. Scale to a full growth program only when you see genuine qualified meetings in your calendar.",
  },
];

/* ------------------------------------------------------------------ */
/* Approved stats strip                                                */
/* ------------------------------------------------------------------ */

export interface Stat {
  /** The value to display, e.g. "1,200" or "34". */
  value: string;
  label: string;
  /** Optional suffix such as "%" or "+". */
  suffix?: string;
  /** The month/year this figure is accurate as of, e.g. "January 2026". */
  asOf: string;
  /** Final approval to render publicly. */
  approved: boolean;
}

/**
 * Trust stats strip. Empty until real, verified figures are supplied with an
 * "as of" label. Hidden entirely while this is empty.
 */
export const stats: Stat[] = [
  { value: "5,000", suffix: "+", label: "Leads generated", asOf: "December 2026", approved: true },
  { value: "10", suffix: "+", label: "Qualified meetings booked", asOf: "December 2026", approved: true },
  { value: "4", suffix: "+", label: "Active client partnerships", asOf: "December 2026", approved: true },
  { value: "4", label: "Markets covered: USA, UK, UAE and Asia", asOf: "December 2026", approved: true },
];

/** Markets where RDX currently runs outbound campaigns. */
export const marketsCovered = [
  { name: "United States", note: "SaaS, IT services and technology buyers" },
  { name: "United Kingdom", note: "B2B software and professional services" },
  { name: "United Arab Emirates", note: "Technology and B2B service companies" },
  { name: "Asia", note: "Technology and outsourcing markets across the region" },
];
