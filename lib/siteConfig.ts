/**
 * Centralized site configuration — single source of truth for all business
 * facts, contact, social profiles, founders, services, and navigation.
 *
 * IMPORTANT: No fabricated facts. Only real, verified information.
 */

export const siteConfig = {
  // Brand
  brandName: "RDX Revenue Agency",
  brandFullForm: "B2B lead generation & outbound sales",
  tagline: "Turn Data Into Revenue.",
  positioning: "B2B Lead Generation & Prospect Research Agency",

  // Contact emails (role-based on the rdxrevenue.agency domain).
  // `contactEmail` is the default used site-wide (JSON-LD, fallbacks).
  contactEmail: "info@rdxrevenue.agency",
  emails: {
    info: "info@rdxrevenue.agency",
    contact: "contact@rdxrevenue.agency",
    hello: "hello@rdxrevenue.agency",
    sales: "sales@rdxrevenue.agency",
    support: "support@rdxrevenue.agency",
    hr: "hr@rdxrevenue.agency",
    careers: "careers@rdxrevenue.agency",
    partners: "partners@rdxrevenue.agency",
    outreach: "outreach@rdxrevenue.agency",
  },

  // Phone numbers and office address. Leave a value empty ("") to hide it;
  // the footer, contact page and structured data show only what is filled in.
  phones: [
    { label: "USA", number: "" }, // e.g. "+1 (302) 555-0123"
    { label: "UK", number: "" }, // e.g. "+44 20 7946 0000"
  ],
  address: {
    street: "",
    city: "",
    region: "",
    postalCode: "",
    country: "",
  },

  // Social profiles (verified)
  social: {
    instagram: "https://www.instagram.com/rdxrevenueagency/",
    linkedin: "https://linkedin.com/in/rdx-revenue-agency-b4a27a444/",
    twitter: "https://x.com/RDXAgency",
  },

  // Calendar booking. Empty = contact form fallback with strategy session details.
  calendarUrl: process.env.CALENDAR_URL ?? "",
  calendarProvider: (() => {
    const url = process.env.CALENDAR_URL ?? "";
    if (url.includes("calendly.com")) return "calendly";
    if (url.includes("cal.com") || url.includes("calendar.google.com"))
      return "cal.com";
    return "none";
  })(),

  // Marketing / SEO
  // Canonical host is www.rdxrevenue.agency. In production set
  // NEXT_PUBLIC_SITE_URL to https://www.rdxrevenue.agency in Vercel — do NOT
  // use the *.vercel.app preview URL.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.rdxrevenue.agency",

  copyrightYear: "2026",

  // Target markets & industries
  targetMarkets: ["United States", "United Kingdom", "International B2B"],
  industries: [
    "SaaS Companies",
    "IT & Software Companies",
    "Software Development Agencies",
    "Technology Companies",
    "B2B Service Providers",
    "Business Consulting Firms",
  ],

  // Navigation
  nav: [
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
  ],

  // CTAs
  primaryCta: {
    label: "Book a strategy call",
    href: "/contact",
  },
  secondaryCta: {
    label: "Take the 2-minute diagnostic",
    href: "/growth-audit",
  },

  // Services (Agency-grade, verifiable, high conversion)
  services: [
    {
      title: "ICP & Market Research",
      slug: "b2b-lead-generation",
      tag: "Buying Committee & Account Mapping",
      metric: "ICP-First",
      description:
        "Define your high-converting Ideal Customer Profile with technographic & firmographic filters. We prioritize accounts with active buying intent, budget, and urgent operational needs.",
      deliverables: [
        "Ideal customer profile & buying committee mapping",
        "Prioritized target account matrix with intent triggers",
        "Value messaging angles tailored to executive priorities",
      ],
    },
    {
      title: "B2B Prospect Research",
      slug: "b2b-prospect-research",
      tag: "Multi-Source Intelligence",
      metric: "Verified Data",
      description:
        "Account research that finds the right stakeholders, recent company changes, tech stack, and hiring signals so your outreach is relevant to each prospect.",
      deliverables: [
        "Verified target account mapping & hiring trends",
        "Decision-maker direct profiles & verified titles",
        "Buying-role prioritization (Champions vs Economic Buyers)",
      ],
    },
    {
      title: "Contact Discovery & Email Verification",
      slug: "lead-database-building",
      tag: "Deliverability-Focused",
      metric: "Clean Lists",
      description:
        "Clean prospect database. Every direct B2B email is validated through multi-step SMTP handshakes, MX record checks, and spam-trap removal before any outreach initiates.",
      deliverables: [
        "Direct verified work email & phone discovery",
        "Multi-step SMTP handshake deliverability validation",
        "Deduplicated, CRM-ready prospect database",
      ],
    },
    {
      title: "Personalized Cold Email Outreach",
      slug: "cold-email-outreach",
      tag: "Custom Value Sequences",
      metric: "Personalized",
      description:
        "Hyper-relevant, compliance-ready outbound email copy crafted around real prospect triggers. Managed mailbox rotation with dedicated DNS authentication (SPF, DKIM, DMARC).",
      deliverables: [
        "Tailored 3-touch personalization sequences & merge tags",
        "Dedicated domain warmup & sending infrastructure",
        "Compliance-aware, personalized outreach",
      ],
    },
    {
      title: "Decision-Maker Research",
      slug: "decision-maker-research",
      tag: "C-Suite & VP Level Access",
      metric: "Decision-Makers",
      description:
        "Map the internal buying committee beyond generic gatekeepers. Direct access to economic buyers (CEOs, CTOs, VPs of Sales & Engineering) who actually hold purchasing authority.",
      deliverables: [
        "Direct stakeholder identification & LinkedIn profiles",
        "Buying committee hierarchy mapping",
        "Enriched contact dossiers with verified credentials",
      ],
    },
    {
      title: "Monitoring & Reporting",
      slug: "monitoring-reporting",
      tag: "Pipeline Analytics",
      metric: "Honest Reporting",
      description:
        "Honest, weekly campaign intelligence: inbox placement metrics, response sentiment classification, meeting handoffs, and actionable copy iteration to compound pipeline growth.",
      deliverables: [
        "Real-time inbox placement & reply sentiment tracking",
        "Transparent weekly executive KPI reporting",
        "A/B messaging iteration & next-step strategic roadmap",
      ],
    },
  ] as {
    title: string;
    slug: string;
    tag: string;
    metric: string;
    description: string;
    deliverables: string[];
    note?: string;
  }[],

  // Process steps
  processSteps: [
    { num: "01", title: "Target & Research", description: "Define your ideal customer profile and map the accounts that fit it." },
    { num: "02", title: "Verify & Clean", description: "Multi-step SMTP validation to keep lists clean and reduce wasted sends." },
    { num: "03", title: "Personalize & Send", description: "High-relevance 3-touch outbound sequences via warmed, isolated secondary domains." },
    { num: "04", title: "Monitor & Handoff", description: "Live reply classification, meeting coordination, and transparent weekly reporting." },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
