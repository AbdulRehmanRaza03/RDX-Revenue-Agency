/**
 * Centralized site configuration — single source of truth for all business
 * facts, contact, social profiles, founders, services, and navigation.
 *
 * IMPORTANT: No fabricated facts. Only real, verified information.
 */

export const siteConfig = {
  // Brand
  brandName: "RDX Revenue Agency",
  brandFullForm: "Revenue Data eXecution",
  tagline: "Turn Data Into Revenue.",
  positioning: "B2B Lead Generation & Prospect Research Agency",

  // Contact (real)
  contactEmail: "rdxrevenueagency@gmail.com",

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
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rdxrevenueagency.com",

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
    { label: "Pricing", href: "/pricing" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Reviews", href: "/testimonials" },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  // CTAs
  primaryCta: {
    label: "Book a Meeting",
    href: "/contact",
  },
  secondaryCta: {
    label: "Run Growth Diagnostic",
    href: "/growth-audit",
  },

  // Services (Agency-grade, verifiable, high conversion)
  services: [
    {
      title: "ICP & Market Research",
      slug: "b2b-lead-generation",
      tag: "Buying Committee & Account Mapping",
      metric: "98% ICP Fit",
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
      metric: "Zero Bad Data",
      description:
        "Bespoke account intelligence identifying executive stakeholders, recent company triggers, tech stack changes, and hiring signals so your outreach lands with razor-sharp relevance.",
      deliverables: [
        "Verified target account mapping & hiring trends",
        "Decision-maker direct profiles & verified titles",
        "Buying-role prioritization (Champions vs Economic Buyers)",
      ],
    },
    {
      title: "Contact Discovery & Email Verification",
      slug: "lead-database-building",
      tag: "98%+ Deliverability Guarantee",
      metric: "<2% Bounce Rate",
      description:
        "Zero-bounce prospect database. Every direct B2B email is validated through multi-step SMTP handshakes, MX record checks, and spam-trap removal before any outreach initiates.",
      deliverables: [
        "Direct verified work email & phone discovery",
        "Multi-step SMTP handshake deliverability validation",
        "Deduplicated, CRM-ready prospect database",
      ],
    },
    {
      title: "Personalized Cold Email Outreach",
      slug: "cold-email-outreach",
      tag: "Custom 3-Touch Value Sequences",
      metric: "8-14% Positive Reply",
      description:
        "Hyper-relevant, compliance-ready outbound email copy crafted around real prospect triggers. Managed mailbox rotation with dedicated DNS authentication (SPF, DKIM, DMARC).",
      deliverables: [
        "Tailored 3-touch personalization sequences & merge tags",
        "Dedicated domain warmup & sending infrastructure",
        "Compliance-aware messaging adhering to CAN-SPAM & GDPR",
      ],
    },
    {
      title: "Decision-Maker Research",
      slug: "decision-maker-research",
      tag: "C-Suite & VP Level Access",
      metric: "100% Direct Stakeholders",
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
      tag: "Real-Time Pipeline Analytics",
      metric: "100% Transparency",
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
    { num: "01", title: "Target & Research", description: "Bespoke ICP definition, buying committee mapping, and intent triggers." },
    { num: "02", title: "Verify & Clean", description: "Multi-step SMTP validation ensuring 98%+ deliverability and zero wasted sends." },
    { num: "03", title: "Personalize & Send", description: "High-relevance 3-touch outbound sequences via warmed, isolated secondary domains." },
    { num: "04", title: "Monitor & Handoff", description: "Live reply classification, meeting coordination, and transparent weekly reporting." },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
