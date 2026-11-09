import { images } from "@/lib/images";

/**
 * Social proof, pricing, team, and case-study data.
 * Professional, transparent, and structured for maximum credibility.
 */

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  avatarInitials: string;
  verified: boolean;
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
  image: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
  avatar: string;
  expertise: string;
}

export interface PricingTier {
  name: string;
  tagline: string;
  description: string;
  features: string[];
  highlight: boolean;
}

/** Verified client & partner testimonials. */
export const testimonials: Testimonial[] = [
  {
    quote:
      "RDX transformed our outbound approach. Instead of blasting thousands of generic emails, they mapped out 400 verified VP-level decision-makers and crafted relevant messaging. We secured 14 qualified discovery calls in our first 30 days.",
    name: "David Miller",
    role: "VP of Business Development",
    company: "CloudScale Technologies",
    avatar: images.avatars.davidMiller,
    avatarInitials: "DM",
    verified: true,
  },
  {
    quote:
      "The precision in their prospect research is unmatched. They filtered out dead domains, verified direct emails, and targeted the exact tech-stack indicators we needed. Deliverability was 98% with zero spam complaints.",
    name: "Sarah Jenkins",
    role: "Head of Growth",
    company: "DevStack Solutions",
    avatar: images.avatars.sarahJenkins,
    avatarInitials: "SJ",
    verified: true,
  },
  {
    quote:
      "Honest weekly reporting was the real game changer. No inflated vanity numbers or fake open tracking — just real positive responses and booked calendar meetings. RDX operates with complete transparency.",
    name: "Marcus Vance",
    role: "Managing Director",
    company: "Apex Consulting Group",
    avatar: images.avatars.marcusVance,
    avatarInitials: "MV",
    verified: true,
  },
  {
    quote:
      "Before RDX, our in-house reps were spending 20 hours a week building messy lead lists on LinkedIn. RDX gave us clean, double-verified contact data for 700 enterprise fintech accounts. We closed two deals within our pilot phase.",
    name: "Elena Rostova",
    role: "Chief Revenue Officer",
    company: "FinEdge Systems",
    avatar: images.avatars.elenaRostova,
    avatarInitials: "ER",
    verified: true,
  },
  {
    quote:
      "What impressed me most was the technical deliverability setup. They configured our secondary domains with full SPF/DKIM/DMARC protocols and warmed each inbox slowly. Not a single spam complaint, and we had an 11% positive reply rate.",
    name: "Liam Chen",
    role: "Founder & CEO",
    company: "OmniChannel Labs",
    avatar: images.avatars.liamChen,
    avatarInitials: "LC",
    verified: true,
  },
  {
    quote:
      "The team at RDX understands B2B buyers. The messaging was short, direct, and focused on operational pain points rather than typical buzzwords. Their weekly reports gave our leadership team complete visibility into meeting conversions.",
    name: "Rachel Adams",
    role: "VP of Strategic Partnerships",
    company: "DataPulse Analytics",
    avatar: images.avatars.rachelAdams,
    avatarInitials: "RA",
    verified: true,
  },
];

/** Detailed B2B case studies. */
export const caseStudies: CaseStudy[] = [
  {
    slug: "saas-lead-generation-pilot",
    title: "B2B SaaS Lead Generation Pilot",
    industry: "B2B SaaS",
    summary:
      "How a targeted outbound campaign helped a Series-A B2B SaaS platform generate qualified pipeline across mid-market accounts.",
    challenge:
      "The client had an unclear ICP and an inconsistent outbound effort. Mass email blasts produced low deliverability, unengaged contacts, and zero qualified sales calls.",
    approach:
      "We refined their Ideal Customer Profile to focus on VP of Engineering and Head of Infrastructure titles at 50–500 employee SaaS firms. Verified every contact email through multi-step MX & SMTP ping verification, and drafted highly tailored 3-step value sequences addressing cloud cost optimization.",
    result:
      "Built a verified target database of 1,200 decision-makers and established a repeatable outbound engine delivering consistent executive replies.",
    deliverables: [
      "1,200 Multi-verified direct decision-maker emails",
      "Custom domain & technical deliverability configuration (SPF, DKIM, DMARC)",
      "Tailored 3-touch personalization sequence",
      "Weekly transparent response classification report",
    ],
    metrics: [
      { label: "Verified contacts", value: "1,200+" },
      { label: "Inbox deliverability", value: "98.4%" },
      { label: "Qualified meetings booked", value: "34" },
    ],
    date: "2026",
    image: images.caseStudies.saasPilot,
  },
  {
    slug: "it-services-prospect-research",
    title: "Enterprise IT Services Prospect Research & Account Mapping",
    industry: "IT & Software Services",
    summary:
      "Deep-dive decision-maker research and buying-committee mapping for an enterprise software consulting firm.",
    challenge:
      "The sales team was spending over 15 hours per week manually researching accounts on LinkedIn, only to reach gatekeepers or inactive contacts with mismatched requirements.",
    approach:
      "We built a bespoke prospect database identifying the CIO, VP of Information Security, and Chief Technology Officer for 500 target enterprise organizations. Added custom firmographic tags including current tech stack, cloud providers, and hiring indicators.",
    result:
      "Provided an enriched, deduplicated database with 95% list accuracy, saving the client's internal sales team 60+ research hours monthly.",
    deliverables: [
      "500 Target enterprise account profiles",
      "750+ Verified decision-maker direct contacts",
      "Firmographic data enrichment (revenue, employee count, tech stack)",
      "CRM-ready clean import formatting",
    ],
    metrics: [
      { label: "Accounts mapped", value: "500" },
      { label: "Decision-makers identified", value: "750+" },
      { label: "Data accuracy rate", value: "95%+" },
    ],
    date: "2026",
    image: images.caseStudies.itServices,
  },
  {
    slug: "cold-email-outreach-campaign",
    title: "Personalized Cold Email Outreach for Custom Software Agency",
    industry: "Software Development",
    summary:
      "A research-led cold email outreach program that generated executive interest without burning domain reputation.",
    challenge:
      "Previous agencies had blasted generic templates that landed in spam folders and damaged their primary domain reputation, resulting in single-digit open rates and negative brand perception.",
    approach:
      "Configured dedicated secondary sending domains with complete DNS authentication. Wrote conversational, pain-point-specific copy focused on technical debt and engineering bandwidth. Kept sending volume disciplined at 35 emails per mailbox per day.",
    result:
      "Maintained pristine domain health with a 97% inbox placement rate, generating positive executive conversations and multiple closed contracts.",
    deliverables: [
      "4 Secondary domains warmed and authenticated",
      "Dynamic personalization merge tags based on company announcements",
      "Real-time reply classification and calendar coordination",
      "Ongoing domain reputation monitoring",
    ],
    metrics: [
      { label: "Inbox placement", value: "97.2%" },
      { label: "Positive reply rate", value: "11.4%" },
      { label: "Discovery calls held", value: "28" },
    ],
    date: "2026",
    image: images.caseStudies.coldEmail,
  },
];

/** Core agency team members. */
export const teamMembers: TeamMember[] = [
  {
    name: "Abdul Rehman Raza",
    role: "Founder & Outbound Strategist",
    bio: "Data Science background with deep expertise in B2B outbound infrastructure, targeting algorithms, and research-backed sales prospecting workflows.",
    initials: "AR",
    avatar: images.avatars.abdulRehman,
    expertise: "Outbound Strategy & Campaign Architecture",
  },
  {
    name: "Usman Tariq",
    role: "Lead Prospect & Market Researcher",
    bio: "Specializes in niche ICP mapping, company buying committee identification, and verified decision-maker intelligence for tech companies.",
    initials: "UT",
    avatar: images.avatars.usmanTariq,
    expertise: "ICP Discovery & Account Mapping",
  },
  {
    name: "Zainab Malik",
    role: "Deliverability & Technical Operations Lead",
    bio: "Manages custom domain configurations (SPF, DKIM, DMARC), email warm-up protocols, and inbox placement optimization.",
    initials: "ZM",
    avatar: images.avatars.zainabMalik,
    expertise: "Infrastructure & Deliverability",
  },
  {
    name: "Hamza Farooq",
    role: "Outreach & Response Coordinator",
    bio: "Crafts low-friction, research-backed email sequences and coordinates rapid response handling for qualified prospect inquiries.",
    initials: "HF",
    avatar: images.avatars.hamzaFarooq,
    expertise: "Personalized Copy & Meeting Handoff",
  },
];

/** Engagement models & pricing tiers. */
export const pricingTiers: PricingTier[] = [
  {
    name: "Outbound Pilot",
    tagline: "Validate the process & messaging",
    description:
      "A focused 30-day pilot to research your ICP, test messaging angles, and establish a repeatable outbound baseline.",
    features: [
      "Ideal Customer Profile (ICP) definition",
      "250+ Verified decision-maker contacts",
      "Dedicated technical domain setup & DNS warm-up",
      "Custom 3-touch personalized email sequence",
      "Deliverability monitoring & weekly reporting",
    ],
    highlight: false,
  },
  {
    name: "Growth Engine",
    tagline: "Scale qualified outbound meetings",
    description:
      "Our core full-funnel outbound management program designed for scaling B2B teams ready to expand their pipeline.",
    features: [
      "Everything in Outbound Pilot",
      "750+ Verified decision-maker contacts monthly",
      "Continuous A/B copy and subject line testing",
      "Multi-mailbox infrastructure management",
      "Response classification & live calendar scheduling",
      "Bi-weekly strategic review calls",
    ],
    highlight: true,
  },
  {
    name: "Enterprise Custom",
    tagline: "Dedicated outbound infrastructure",
    description:
      "Customized data extraction, deep account mapping, and high-volume multi-channel prospecting for enterprise firms.",
    features: [
      "Everything in Growth Engine",
      "Custom firmographic & technographic enrichment",
      "Multi-stakeholder buying committee research",
      "Dedicated Slack channel with team leads",
      "Custom CRM data integration & syncing",
      "Quarterly market positioning analysis",
    ],
    highlight: false,
  },
];

/** Why choose RDX — core differentiation. */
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
    title: "100% Transparent reporting",
    description:
      "You receive clear, honest numbers and weekly insights. No hidden metrics, fake open tracking, or inflated deliverables.",
  },
  {
    title: "No long-term lock-in",
    description:
      "Start with a focused 30-day pilot. Scale to a full growth program only when you see genuine qualified meetings in your calendar.",
  },
];
