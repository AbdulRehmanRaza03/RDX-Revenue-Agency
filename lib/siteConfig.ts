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

  // Calendar booking (Section 14.3). Empty = contact form fallback.
  calendarUrl: process.env.CALENDAR_URL ?? "",
  calendarProvider: (() => {
    const url = process.env.CALENDAR_URL ?? "";
    if (url.includes("calendly.com")) return "calendly";
    if (url.includes("cal.com") || url.includes("calendar.google.com"))
      return "cal.com";
    return "none";
  })(),

  // Marketing / SEO — real production domain is set via env var.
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
    label: "Run the Growth Diagnostic",
    href: "/growth-audit",
  },

  // Services (in-scope, honest — no guarantees or pricing)
  services: [
    {
      title: "ICP & Market Research",
      slug: "b2b-lead-generation",
      description:
        "Define your ideal customer profile and the accounts most likely to buy, so outreach targets the right people.",
      deliverables: [
        "Ideal customer profile & buyer committee",
        "Prioritized target account list",
        "Messaging notes aligned to buyer needs",
      ],
    },
    {
      title: "B2B Prospect Research",
      slug: "b2b-prospect-research",
      description:
        "Find the right accounts and the specific decision-makers who can act on your offer.",
      deliverables: [
        "Verified target account mapping",
        "Decision-maker contact profiles",
        "Buying-role prioritization",
      ],
    },
    {
      title: "Contact Discovery & Email Verification",
      slug: "lead-database-building",
      description:
        "Build a clean, verified database of business contacts so outreach is not wasted on bad data.",
      deliverables: [
        "Business email discovery",
        "Email verification & deliverability checks",
        "Deduplicated contact database",
      ],
    },
    {
      title: "Personalized Cold Email Outreach",
      slug: "cold-email-outreach",
      description:
        "Prepare and manage a compliant, personalized cold email campaign built on research, not guesswork.",
      deliverables: [
        "Personalized copy & sequences",
        "Campaign setup & sending management",
        "Compliance-aware messaging",
      ],
    },
    {
      title: "Decision-Maker Research",
      slug: "decision-maker-research",
      description:
        "Identify the specific decision-makers within each account who can act on your offer.",
      deliverables: [
        "Decision-maker identification",
        "Buying-role mapping",
        "Contact profile enrichment",
      ],
    },
    {
      title: "Monitoring & Reporting",
      slug: "monitoring-reporting",
      description:
        "Track campaign performance and report results honestly, so next actions are clear.",
      deliverables: [
        "Deliverability & reply tracking",
        "Clear performance reporting",
        "Next-step recommendations",
      ],
    },
  ] as {
    title: string;
    slug: string;
    description: string;
    deliverables: string[];
    note?: string;
  }[],

  // Process steps
  processSteps: [
    { num: "01", title: "Research", description: "Define your ICP and map target accounts and decision-makers." },
    { num: "02", title: "Verify", description: "Build a clean, verified contact database before outreach." },
    { num: "03", title: "Personalize", description: "Prepare compliant, personalized cold email campaigns." },
    { num: "04", title: "Monitor & Report", description: "Track performance and report honestly with clear next steps." },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
