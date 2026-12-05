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
  /** Consent received to use the client's anonymized details in a named study. */
  nameUseConsent: boolean;
  /** Final approval to render publicly. */
  approved: boolean;
}

/**
 * Detailed B2B case studies. Empty until real, name-use-consented results are
 * supplied. The /case-studies pages hide themselves while this is empty.
 */
export const caseStudies: CaseStudy[] = [];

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
    name: "Faizan Ali",
    role: "Lead B2B Prospect & Market Researcher",
    department: "Market Intelligence",
    bio: "Maps target industries, buying committees, and high-intent accounts using firmographic, technographic, and hiring trigger signals.",
    initials: "FA",
    expertise: "ICP Mapping & Account Intelligence",
    responsibilities: [
      "Target account discovery",
      "Decision-maker & buying committee mapping",
      "Intent triggers & company signal research",
    ],
    photoUrl: null,
  },
  {
    name: "Alia Amir",
    role: "Cold Email Copywriting & Messaging Strategist",
    department: "Messaging & Conversion",
    bio: "Crafts concise, research-backed cold email sequences and variations tailored to executive pain points.",
    initials: "AA",
    expertise: "B2B Copywriting & Sequence Design",
    responsibilities: [
      "Personalized first-line hooks & messaging angles",
      "Multi-touch follow-up sequence writing",
      "Subject line & CTA optimization",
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
export const stats: Stat[] = [];
