/**
 * Centralized site configuration (SYS-001 → SYS-010).
 *
 * This is the single source of truth for all business facts: brand, tagline,
 * contact email, calendar URL, services, and diagnostic data. No business
 * fact should be hardcoded inside components.
 */

export const siteConfig = {
  // Brand (Section 9.1)
  brandName: "RDX Revenue Agency",
  brandFullForm: "Revenue Data eXecution",
  tagline: "Turn Data Into Revenue.",

  // Contact / integrations (Section 14)
  // OWN-003: safe placeholder — replace with a real value at launch.
  contactEmail: "hello@rdxrevenue.example",

  // Calendar booking (Section 14.3).
  // CALENDAR_URL is public (safe to embed). Empty = calendar not configured,
  // so the contact form is the honest fallback (never show a fake calendar).
  calendarUrl: process.env.CALENDAR_URL ?? "",

  // Calendar provider: "cal.com", "calendly", or "none".
  // Auto-detected from the URL, but can be overridden here.
  calendarProvider: (() => {
    const url = process.env.CALENDAR_URL ?? "";
    if (url.includes("calendly.com")) return "calendly";
    if (url.includes("cal.com") || url.includes("calendar.google.com"))
      return "cal.com";
    return "none";
  })(),

  // Marketing / SEO
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rdxrevenue.example",

  // Copyright year (kept deterministic for static prerendering).
  copyrightYear: "2026",

  // Navigation (Section 7.1)
  nav: [
    { label: "Services", href: "/services" },
    { label: "Growth Diagnostic", href: "/growth-audit" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  // Primary CTA (Section 3.7)
  primaryCta: {
    label: "Book a Discovery Call",
    href: "/contact",
  },
  secondaryCta: {
    label: "Run the Growth Diagnostic",
    href: "/growth-audit",
  },

  // In-scope services (Section 3.6 / 8.2) — honest, no guarantees or pricing.
  services: [
    {
      title: "ICP & Market Research",
      description:
        "Define your ideal customer profile and the accounts most likely to buy, so outreach targets the right people.",
      deliverables: [
        "Ideal customer profile & buyer committee",
        "Prioritized target account list",
        "Messaging notes aligned to buyer needs",
      ],
    },
    {
      title: "Account & Decision-Maker Research",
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
      description:
        "Build a clean list of verified business contacts so outreach is not wasted on bad data.",
      deliverables: [
        "Business email discovery",
        "Email verification & deliverability checks",
        "Deduplicated contact list",
      ],
    },
    {
      title: "Personalized Cold Email Campaigns",
      description:
        "Prepare and manage a compliant, personalized cold email campaign built on research, not guesswork.",
      deliverables: [
        "Personalized copy & sequences",
        "Campaign setup & sending management",
        "Compliance-aware messaging",
      ],
    },
    {
      title: "Monitoring & Reporting",
      description:
        "Track campaign performance and report results honestly, so next actions are clear.",
      deliverables: [
        "Deliverability & reply tracking",
        "Clear performance reporting",
        "Next-step recommendations",
      ],
    },
    {
      title: "Reply Classification & Meeting Coordination",
      description:
        "Turn replies into organized follow-up and qualified meetings that reach sales.",
      deliverables: [
        "Reply classification & routing",
        "Qualified meeting coordination",
        "Handoff notes for your team",
      ],
    },
    {
      title: "Outreach Workflow Automation",
      description:
        "Automate parts of the research and outreach workflow — offered only where the capability genuinely exists.",
      deliverables: [
        "Workflow automation where available",
        "Process documentation handoff",
        "Scalability review",
      ],
      note: "Available where the capability genuinely exists.",
    },
  ] as {
    title: string;
    description: string;
    deliverables: string[];
    note?: string;
  }[],
} as const;

export type SiteConfig = typeof siteConfig;
