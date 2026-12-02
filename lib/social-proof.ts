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
  department: string;
  bio: string;
  initials: string;
  expertise: string;
  responsibilities: string[];
  isFounder?: boolean;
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

/** Core agency team members managing end-to-end outbound execution. */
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
      "21-day warm-up & inbox placement monitoring",
    ],
  },
  {
    name: "Faizan Ali",
    role: "Lead B2B Prospect & Market Researcher",
    department: "Market Intelligence",
    bio: "Maps target industries, buying committees, and high-intent accounts using firmographic, technographic, and hiring trigger signals.",
    initials: "FA",
    expertise: "ICP Mapping & Account Intelligence",
    responsibilities: [
      "TAM/SAM target account discovery",
      "Decision-maker & buying committee mapping",
      "Intent triggers & company signal research",
    ],
  },
  {
    name: "Farhan Ali",
    role: "Data Enrichment & Verification Specialist",
    department: "Data Quality & QA",
    bio: "Executes multi-pass email verification, SMTP handshakes, and CRM deduplication to keep bounce rates strictly below 2%.",
    initials: "FA",
    expertise: "Triple-Pass SMTP Verification",
    responsibilities: [
      "Multi-source contact data enrichment",
      "SMTP handshake & catch-all filtering",
      "CRM-ready list hygiene & deduplication",
    ],
  },
  {
    name: "Alia Amir",
    role: "Cold Email Copywriting & Messaging Strategist",
    department: "Messaging & Conversion",
    bio: "Crafts concise, research-backed cold email sequences and spintax variations tailored to executive pain points without robotic AI clichés.",
    initials: "AA",
    expertise: "B2B Copywriting & Sequence Design",
    responsibilities: [
      "Personalized first-line hooks & messaging angles",
      "Multi-touch follow-up sequence writing",
      "A/B subject line & CTA optimization",
    ],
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
      "Real-time reply sentiment classification",
      "15-minute hot-lead routing & calendar handoff",
    ],
  },
  {
    name: "Bisma Asif",
    role: "Client Success & Pipeline Reporting Lead",
    department: "Client Success & Analytics",
    bio: "Delivers transparent weekly performance dossiers, tracks meeting conversion KPIs, and coordinates bi-weekly strategy iterations with clients.",
    initials: "BA",
    expertise: "KPI Analytics & Client Reporting",
    responsibilities: [
      "Weekly verified pipeline & reply reporting",
      "Client communication & strategy syncs",
      "Campaign iteration & conversion analysis",
    ],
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
