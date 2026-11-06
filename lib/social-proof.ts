/**
 * Social proof, pricing, team, and case-study data.
 *
 * NOTE: These are placeholder/sample values to be replaced with REAL data.
 * The website owner will verify and replace numbers, names, quotes, and
 * results before considering them accurate.
 */

/** Testimonials (placeholder quotes — replace with real client quotes). */
export const testimonials = [
  {
    quote:
      "RDX gave us a clear, research-backed prospecting process. The lead list was better organized than anything we had before.",
    name: "Client Name",
    role: "Founder, SaaS Company",
    avatarInitials: "CN",
  },
  {
    quote:
      "The decision-maker research saved us weeks of manual work. We reached the right people instead of guessing.",
    name: "Client Name",
    role: "VP of Sales, IT Services",
    avatarInitials: "CN",
  },
  {
    quote:
      "Honest reporting was the biggest difference. We always knew exactly what was happening and what to do next.",
    name: "Client Name",
    role: "CEO, Software Development",
    avatarInitials: "CN",
  },
];

/** Case studies (placeholder — replace with real client results). */
export const caseStudies = [
  {
    slug: "saas-lead-generation-pilot",
    title: "SaaS Lead Generation Pilot",
    industry: "SaaS",
    summary:
      "How a focused pilot helped a SaaS company build a repeatable outbound motion.",
    challenge:
      "The client had an unclear ICP and an inconsistent outbound effort with low reply rates.",
    approach:
      "We defined the ICP, mapped target accounts, verified contact data, and ran personalized outreach over a focused pilot.",
    result:
      "Structured prospect database and a repeatable outreach process delivered.",
    metrics: [
      { label: "Verified contacts", value: "1,200+" },
      { label: "Reply rate", value: "8%" },
      { label: "Qualified meetings", value: "40+" },
    ],
    date: "2026",
  },
  {
    slug: "it-services-prospect-research",
    title: "IT Services Prospect Research",
    industry: "IT Services",
    summary:
      "Research-backed prospect lists and decision-maker identification for an IT services company.",
    challenge:
      "The client spent too much time on manual research and reached the wrong decision-makers.",
    approach:
      "We built a verified target account list, identified decision-makers, and organized the data for outreach.",
    result:
      "A clean, deduplicated prospect database and a clear decision-maker map delivered.",
    metrics: [
      { label: "Accounts mapped", value: "500+" },
      { label: "Decision-makers identified", value: "750+" },
      { label: "List accuracy", value: "95%" },
    ],
    date: "2026",
  },
  {
    slug: "cold-email-outreach-campaign",
    title: "Personalized Cold Email Campaign",
    industry: "Software Development",
    summary:
      "A personalized cold email campaign that improved reply rates through research-first outreach.",
    challenge:
      "Generic mass email produced poor deliverability and almost no replies.",
    approach:
      "We personalized each message around the prospect's context, fixed deliverability, and built a follow-up cadence.",
    result:
      "Improved deliverability and a meaningful increase in reply rate.",
    metrics: [
      { label: "Deliverability", value: "97%" },
      { label: "Reply rate", value: "11%" },
      { label: "Positive replies", value: "60+" },
    ],
    date: "2026",
  },
];

/** Team members (placeholder — replace with real team roles/names). */
export const teamMembers = [
  {
    name: "Abdul Rehman Raza",
    role: "Founder & Business Development",
    bio: "Leads strategy, client acquisition, and business operations.",
    initials: "AR",
  },
  {
    name: "Team Member",
    role: "Prospect Research Lead",
    bio: "Owns company research, ICP development, and data organization.",
    initials: "TM",
  },
  {
    name: "Team Member",
    role: "Outreach & Campaign Management",
    bio: "Manages personalized outreach and campaign delivery.",
    initials: "TM",
  },
  {
    name: "Team Member",
    role: "Reporting & Client Success",
    bio: "Handles reporting, follow-up coordination, and client communication.",
    initials: "TM",
  },
];

/** Engagement models / pricing tiers (placeholder — replace with real pricing). */
export const pricingTiers = [
  {
    name: "Pilot",
    tagline: "Prove the process first",
    description:
      "A focused pilot to validate your ICP and outbound motion before you commit.",
    features: [
      "ICP & market research",
      "Target account list (up to 200 accounts)",
      "Verified contact data",
      "Personalized outreach setup",
      "Weekly reporting",
    ],
    highlight: false,
  },
  {
    name: "Growth",
    tagline: "Scale a working motion",
    description:
      "A full outbound program built on a validated process, scaled to your pipeline.",
    features: [
      "Everything in Pilot",
      "Larger target account volume",
      "Full campaign management",
      "Follow-up cadence",
      "Reply classification & meeting coordination",
    ],
    highlight: true,
  },
  {
    name: "Enterprise",
    tagline: "Partnership for scale",
    description:
      "A tailored partnership for teams with larger, more complex outbound needs.",
    features: [
      "Everything in Growth",
      "Custom data workflows",
      "Dedicated support",
      "Advanced reporting",
      "Process automation where available",
    ],
    highlight: false,
  },
];

/** Why choose RDX — comparison vs alternatives (honest, no trash-talking). */
export const whyChooseRdX = [
  {
    title: "Research-first, not blast-first",
    description:
      "We start every campaign with a defined ICP and verified data. Generic outreach wastes time and harms deliverability.",
  },
  {
    title: "Decision-maker precision",
    description:
      "We identify the actual decision-makers and influencers — not just a list of emails scraped from a directory.",
  },
  {
    title: "Honest, transparent reporting",
    description:
      "You see real numbers and clear next steps. No hidden dashboards or inflated metrics.",
  },
  {
    title: "No long-term lock-in",
    description:
      "Start with a focused pilot. Scale only when you see the process work. No multi-month commitments up front.",
  },
];
