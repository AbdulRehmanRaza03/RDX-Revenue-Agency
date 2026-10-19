/**
 * Interactive diagnostic data + deterministic recommendation mapping
 * (Section 8.8 / 8.9, DIAG-001 → DIAG-006).
 *
 * The recommendation is derived SOLELY from selected challenge IDs.
 * No random results, no hardcoded unrelated outcomes.
 */

export type ChallengeId =
  | "c1"
  | "c2"
  | "c3"
  | "c4"
  | "c5"
  | "c6"
  | "c7"
  | "c8";

export interface Challenge {
  id: ChallengeId;
  label: string;
  description: string;
  recommendation: string;
}

export const challenges: Challenge[] = [
  {
    id: "c1",
    label: "Unclear ICP",
    description: "You are unsure who your ideal customer really is.",
    recommendation: "ICP + buyer committee messaging framework",
  },
  {
    id: "c2",
    label: "Weak differentiation",
    description: "You struggle to stand out from competitors.",
    recommendation:
      "Category positioning + value proposition architecture",
  },
  {
    id: "c3",
    label: "Low reply / meeting conversion",
    description: "Your outreach gets few replies or booked meetings.",
    recommendation:
      "Personalized outbound + follow-up cadence review",
  },
  {
    id: "c4",
    label: "Not enough qualified leads",
    description: "You need more of the right accounts and contacts.",
    recommendation:
      "Target account + decision-maker research expansion",
  },
  {
    id: "c5",
    label: "Broken handoff",
    description: "Replies are not turning into coordinated meetings.",
    recommendation:
      "Reply classification + meeting coordination process",
  },
  {
    id: "c6",
    label: "Long / stalled cycles",
    description: "Deals stall or take too long to close.",
    recommendation: "Mid-funnel content + follow-up enablement",
  },
  {
    id: "c7",
    label: "Manual / unscalable outreach",
    description: "Your process does not scale past manual effort.",
    recommendation:
      "Research + verification workflow (and automation where available)",
  },
  {
    id: "c8",
    label: "No clear ROI",
    description: "You cannot tell whether outreach is working.",
    recommendation: "Campaign monitoring + reporting framework",
  },
] as const;

/** Single-select options for Step 2 (company context). */
export const revenueStages = [
  { id: "pre-revenue", label: "Pre-revenue / validating" },
  { id: "early", label: "Early revenue (< $10k/mo)" },
  { id: "growing", label: "Growing ($10k–$100k/mo)" },
  { id: "scaling", label: "Scaling ($100k+/mo)" },
] as const;

export const salesMotions = [
  { id: "founder-led", label: "Founder-led sales" },
  { id: "sales-team", label: "Dedicated sales team" },
  { id: "product-led", label: "Product-led + sales assist" },
  { id: "agency-partner", label: "Agency / partner channel" },
] as const;

/**
 * Deterministic recommendation list derived from selected challenge IDs.
 * Returns the recommendation strings in the order the challenges appear.
 */
export function getRecommendations(ids: ChallengeId[]): string[] {
  return ids
    .map((id) => challenges.find((c) => c.id === id)?.recommendation)
    .filter((r): r is string => Boolean(r));
}

export const MAX_CHALLENGES = 3;
export const MIN_CHALLENGES = 1;
