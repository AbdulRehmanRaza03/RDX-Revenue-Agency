/**
 * Industry-specific content for the Industries section (master prompt #7).
 * Preserves the industries already selected by RDX. Each industry has its own
 * tailored overview, challenges, ICP, decision-makers, and RDX approach.
 */

export interface IndustryDetail {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  challenges: string[];
  decisionMakers: string[];
  approach: string[];
}

export const industries: IndustryDetail[] = [
  {
    slug: "saas-companies",
    name: "SaaS Companies",
    tagline: "Recurring-revenue software businesses",
    description:
      "SaaS companies sell a product that requires a focused ideal customer profile and precise account targeting. Content-driven and product-led, their outbound needs are different from traditional services.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    challenges: [
      "Defining a focused ICP across a competitive market",
      "Identifying accounts that match their product's value",
      "Reaching the right decision-makers in multi-stakeholder sales",
    ],
    decisionMakers: ["Founders", "CEOs", "VP of Sales", "Head of Growth"],
    approach: [
      "Define ICP by company size, tech stack and pain point",
      "Research accounts using product-fit signals",
      "Identify champions and economic buyers",
      "Personalize outreach around the prospect's stack",
    ],
  },
  {
    slug: "it-services",
    name: "IT Services",
    tagline: "Managed services and IT consulting",
    description:
      "IT service companies sell into technical, often complex buying environments. Decision-making is slower and involves technical champions as well as business buyers.",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1200&auto=format&fit=crop",
    challenges: [
      "Long, multi-stakeholder sales cycles",
      "Differentiating commoditized IT services",
      "Identifying both technical and business buyers",
    ],
    decisionMakers: ["CTO", "IT Director", "VP of Engineering", "COO"],
    approach: [
      "Map accounts by industry and IT maturity",
      "Identify technical champions and economic buyers",
      "Build verified contact data",
      "Personalize around technical and business needs",
    ],
  },
  {
    slug: "software-development",
    name: "Software Development Companies",
    tagline: "Custom software and product engineering",
    description:
      "Software development companies sell project-based or team-based services. Their buyers are often non-technical founders who need a reliable partner.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    challenges: [
      "Winning trust for project-based work",
      "Reaching founders and CTOs who need build capacity",
      "Standing out in a crowded engineering market",
    ],
    decisionMakers: ["Founders", "CTO", "VP of Engineering"],
    approach: [
      "Target companies planning new product builds",
      "Identify founders and technical leads",
      "Research project signals and hiring intent",
      "Personalize outreach around build capacity",
    ],
  },
  {
    slug: "technology-companies",
    name: "Technology Companies",
    tagline: "Broad technology businesses",
    description:
      "Technology companies span hardware, platforms, and infrastructure. They need qualified, well-researched prospects in adjacent or vertical markets.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
    challenges: [
      "Finding qualified accounts in wide markets",
      "Identifying the right decision-maker across functions",
      "Maintaining a steady outbound pipeline",
    ],
    decisionMakers: ["VP of Sales", "Head of Partnerships", "CEO"],
    approach: [
      "Define ICP by vertical and use case",
      "Research accounts and buying roles",
      "Build verified, deduplicated lists",
      "Personalize outreach by role and outcome",
    ],
  },
  {
    slug: "b2b-service-providers",
    name: "B2B Service Providers",
    tagline: "Professional and business services",
    description:
      "B2B service providers sell expertise and outcomes. Their outbound relies on trust, relevance, and a clear understanding of the buyer's problem.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop",
    challenges: [
      "Building trust before the first conversation",
      "Finding decision-makers who own the problem",
      "Differentiating commoditized services",
    ],
    decisionMakers: ["CEO", "VP of Operations", "Department Heads"],
    approach: [
      "Define ICP by industry and pain point",
      "Research accounts and decision-makers",
      "Build verified contact data",
      "Personalize around specific business outcomes",
    ],
  },
  {
    slug: "business-consulting",
    name: "Business Consulting Firms",
    tagline: "Strategy and advisory consultancies",
    description:
      "Consulting firms sell high-value advisory engagements. Their buyers are senior leaders who need a credible, research-backed first touch.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1200&auto=format&fit=crop",
    challenges: [
      "Reaching senior decision-makers",
      "Establishing credibility quickly",
      "Qualifying accounts with real budgets",
    ],
    decisionMakers: ["CEO", "CFO", "Managing Director", "Partner"],
    approach: [
      "Target senior decision-makers",
      "Research strategic priorities and challenges",
      "Build verified executive contact data",
      "Personalize outreach around strategic outcomes",
    ],
  },
];
