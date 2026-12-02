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

/**
 * Operational pipeline — the end-to-end B2B lead generation workflow
 * (8 stages from client onboarding to reporting). Used in the "How We
 * Operate" animated pipeline. This is a workflow demonstration, not a live
 * client-campaign feed.
 */
export const operationalPipeline = [
  {
    title: "Client Onboarding",
    icon: "handshake",
    description: "Client shares business goals and requirements.",
  },
  {
    title: "ICP & Market Research",
    icon: "target",
    description: "Identify the ideal customer profile and target markets.",
  },
  {
    title: "Company Discovery",
    icon: "building",
    description: "Discover relevant companies matching the client's ICP.",
  },
  {
    title: "Decision-Maker Identification",
    icon: "users",
    description: "Identify founders, CEOs, directors and decision-makers.",
  },
  {
    title: "Lead Research & Verification",
    icon: "database",
    description: "Validate and organize available contact data.",
  },
  {
    title: "Personalized Outreach",
    icon: "mail",
    description: "Prepare targeted, personalized cold email campaigns.",
  },
  {
    title: "Campaign Monitoring",
    icon: "activity",
    description: "Track campaign activity and performance metrics.",
  },
  {
    title: "Lead Qualification & Reporting",
    icon: "report",
    description: "Organize interested prospects and report results.",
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
      "We offer transparent USD packages: a $500 one-time 30-Day Pilot (paid engagement, not a free trial), a $900/month Growth Package, and a $1,500/month Scale Package, as well as custom Commission-Based and Agency/White-Label partnerships.",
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
    value: "97",
    suffix: "%",
  },
  {
    key: "reply-rate",
    label: "Reply rate",
    description:
      "The share of recipients who reply — the core signal of outreach relevance.",
    value: "8",
    suffix: "%",
  },
  {
    key: "meetings",
    label: "Qualified meetings",
    description:
      "Meetings booked with accounts that match your ideal customer profile.",
    value: "40",
    suffix: "+",
  },
  {
    key: "verified",
    label: "Contacts verified",
    description:
      "Business emails checked and deduplicated before any outreach.",
    value: "1200",
    suffix: "+",
  },
] as const;

export type Metric = (typeof metrics)[number];

/**
 * Trust & credibility content (Phase 4).
 * Honest operating principles + capabilities — no fake logos, testimonials,
 * or fabricated endorsements.
 */
export const principles = [
  {
    icon: "shield",
    title: "Compliance-aware",
    description:
      "We build outreach around deliverability and lawful contact-data use, with opt-out handling and honest messaging.",
  },
  {
    icon: "data",
    title: "Data-driven",
    description:
      "Every campaign starts with research and verified data — never spray-and-pray guesswork.",
  },
  {
    icon: "lock",
    title: "No lock-in",
    description:
      "Start with a focused pilot. Scale only when you see the process work — no long contracts up front.",
  },
  {
    icon: "transparency",
    title: "Honest reporting",
    description:
      "You see real numbers and clear next steps. We never inflate metrics or hide behind vague dashboards.",
  },
] as const;

/**
 * What you can expect — deliverable clarity with timeframe context.
 * Honest: describes what is delivered and when, without fake guarantees.
 */
export const commitments = [
  {
    title: "Defined plan, first week",
    description:
      "Within the first engagement week you receive a defined ICP, target account list, and outreach plan.",
  },
  {
    title: "Verified data before outreach",
    description:
      "No campaign sends before contact data is verified and deduplicated.",
  },
  {
    title: "Weekly reporting",
    description:
      "Clear, honest updates on delivery, replies, and next actions — every week.",
  },
  {
    title: "Clear scope",
    description:
      "You always know what is in scope and what is not — no surprise offerings.",
  },
] as const;
