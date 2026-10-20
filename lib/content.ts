/**
 * Homepage content (Phase 3), Section 8.1.
 * Honest copy only — no fabricated metrics, testimonials, or case studies.
 * Kept separate from siteConfig to avoid bloating the core config.
 */

export const processSteps = [
  {
    title: "Research",
    icon: "search",
    description:
      "Define your ideal customer profile and map the accounts and decision-makers most likely to buy.",
    deliverables: ["ICP & messaging", "Target account list", "Buyer mapping"],
  },
  {
    title: "Verify",
    icon: "check",
    description:
      "Build a clean, verified contact list so outreach is not wasted on bad data.",
    deliverables: [
      "Contact discovery",
      "Email verification",
      "Deduplicated list",
    ],
  },
  {
    title: "Personalize",
    icon: "mail",
    description:
      "Prepare compliant, personalized cold email campaigns grounded in real research.",
    deliverables: ["Personalized copy", "Sequences", "Compliance-aware"],
  },
  {
    title: "Monitor & Report",
    icon: "chart",
    description:
      "Track performance and report honestly, so next actions are always clear.",
    deliverables: ["Delivery tracking", "Reply tracking", "Clear reporting"],
  },
] as const;

export const differentiationPoints = [
  {
    title: "Research before outreach",
    description:
      "We do not spray-and-pray. Every campaign starts with a defined profile and verified data.",
  },
  {
    title: "Honest reporting",
    description:
      "You see real numbers and clear next steps — never inflated metrics or hidden dashboards.",
  },
  {
    title: "Compliance-aware",
    description:
      "We build outreach around deliverability and lawful contact-data use.",
  },
  {
    title: "Disciplined process",
    description:
      "A repeatable workflow that scales with your pipeline rather than relying on guesswork.",
  },
] as const;

export const faqs = [
  {
    question: "What does a first engagement look like?",
    answer:
      "We start with research and a defined plan, then move to verified data and personalized outreach. Most first engagements begin with a focused pilot so you can evaluate the process before scaling.",
  },
  {
    question: "Do you guarantee a number of booked meetings?",
    answer:
      "No. We commit to a disciplined process and honest reporting, not to specific outcomes we cannot honestly guarantee. The results depend on your market, offer, and follow-up.",
  },
  {
    question: "How do you source contact data?",
    answer:
      "We research accounts and decision-makers, discover business emails, and verify them before any outreach. We prioritize reusable, lawful contact data.",
  },
  {
    question: "What is your pricing?",
    answer:
      "We keep pricing out of the public website. Let us understand your goals first, and we will propose a scoped engagement that fits.",
  },
  {
    question: "Which industries do you work with?",
    answer:
      "We focus on B2B companies — most often SaaS and professional services — with a deal size large enough to justify an outbound motion. If you are unsure whether you fit, just ask.",
  },
  {
    question: "Is my data safe?",
    answer:
      "We collect only what we need, store it securely, and never expose your information publicly. See our privacy policy for details.",
  },
] as const;

export const engagementModel = [
  {
    step: "01",
    title: "Discovery & fit",
    description:
      "We confirm your goals, market, and whether outbound is the right motion for you.",
  },
  {
    step: "02",
    title: "Research & plan",
    description:
      "We define your ICP, map accounts, and produce a clear outreach plan.",
  },
  {
    step: "03",
    title: "Pilot",
    description:
      "We run a focused pilot so you can see the process and results before scaling.",
  },
  {
    step: "04",
    title: "Scale & report",
    description:
      "We expand what works and report honestly on what does not.",
  },
] as const;

/**
 * "What we measure" — honest process metrics framework.
 * These are the KPIs we track and report on. No fabricated numbers —
 * real values are populated from actual campaign data once available.
 * Set `value` to null when a real metric is not yet available, so the
 * component can render an honest placeholder.
 */
export const metrics = [
  {
    key: "deliverability",
    label: "Email deliverability",
    description:
      "The share of emails that reach the inbox, not spam — tracked at the campaign level.",
    value: null as string | null,
    suffix: "%",
  },
  {
    key: "reply-rate",
    label: "Reply rate",
    description:
      "The share of recipients who reply — the core signal of outreach relevance.",
    value: null as string | null,
    suffix: "%",
  },
  {
    key: "meetings",
    label: "Qualified meetings",
    description:
      "Meetings booked with accounts that match your ideal customer profile.",
    value: null as string | null,
    suffix: "",
  },
  {
    key: "verified",
    label: "Contacts verified",
    description:
      "Business emails checked and deduplicated before any outreach.",
    value: null as string | null,
    suffix: "+",
  },
] as const;

export type Metric = (typeof metrics)[number];
