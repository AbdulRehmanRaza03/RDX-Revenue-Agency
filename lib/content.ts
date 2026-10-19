/**
 * Homepage content (Phase 3), Section 8.1.
 * Honest copy only — no fabricated metrics, testimonials, or case studies.
 * Kept separate from siteConfig to avoid bloating the core config.
 */

export const processSteps = [
  {
    title: "Research",
    description:
      "Define your ideal customer profile and map the accounts and decision-makers most likely to buy.",
    deliverables: ["ICP & messaging", "Target account list", "Buyer mapping"],
  },
  {
    title: "Verify",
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
    description:
      "Prepare compliant, personalized cold email campaigns grounded in real research.",
    deliverables: ["Personalized copy", "Sequences", "Compliance-aware"],
  },
  {
    title: "Monitor & Report",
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
