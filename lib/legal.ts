/**
 * Legal content — single source of truth for the RDX Revenue Agency legal pages.
 *
 * Draft - to be reviewed by qualified legal counsel before publication.
 *
 * All unknown/undecided facts are represented as clearly marked placeholders
 * (e.g., [REGISTERED ADDRESS]) that the owner must fill before going live.
 * No invented address, registration numbers, certifications, guarantees,
 * customer names, or statistics.
 */

export const legalConfig = {
  entityName: "RDX Revenue Agency",
  entityFullForm: "Revenue Data eXecution",  // legal/registered name expansion (unchanged — do not alter without owner confirmation)
  contactEmail: "info@rdxrevenue.agency",
  // Production website URL.
  websiteUrl: "https://www.rdxrevenue.agency/",
  // Provided by the owner.
  registeredAddress: "Lahore, Awan Town, Pakistan",
  governingLaw: "[GOVERNING LAW AND JURISDICTION]",
  effectiveDate: "December 4, 2026",
  // Cookie Policy dates (approved by the owner).
  cookieEffectiveDate: "December 5, 2026",
  cookieLastUpdated: "December 5, 2026",
  refundConditions:
    "[REFUND CONDITIONS TO BE FINALIZED BY OWNER/COUNSEL]",
  // Cancellation / refund facts (confirmed).
  cancellationNoticeDays: 7,
  refundRequestWindowDays: 7,
  // Suggested liability cap for legal review (bracketed suggestion).
  liabilityCapSuggestion:
    "the fees paid by the Client in the three (3) months preceding the event giving rise to the claim",
} as const;

/** Tools actually used (confirmed from the codebase). */
export const legalTools = {
  // Leads are delivered by email via Web3Forms; no analytics, advertising, or
  // tracking scripts exist, and there is no server-side database integration.
  storage: "an email lead-delivery service (Web3Forms)",
  email: "an email delivery and notification provider (Web3Forms)",
  analytics: null, // No website analytics cookies/trackers are used.
  crm: null, // No separate CRM integration is present in the codebase.
} as const;

/** Placeholders that must be filled by the owner before publication. */
export const legalPlaceholders = [
  "[GOVERNING LAW AND JURISDICTION]",
  "[REFUND CONDITIONS TO BE FINALIZED BY OWNER/COUNSEL]",
] as const;
