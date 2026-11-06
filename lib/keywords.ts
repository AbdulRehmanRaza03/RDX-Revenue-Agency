/**
 * Keyword strategy & mapping (research-ready, no fabricated metrics).
 * Search intent classified; keywords mapped to pages to prevent cannibalization.
 * Note: search volume/CPC/difficulty are NOT claimed — these require
 * verified keyword research data (e.g., Google Keyword Planner).
 */

export type SearchIntent =
  | "informational"
  | "commercial"
  | "transactional"
  | "navigational";

export interface KeywordTarget {
  keyword: string;
  intent: SearchIntent;
  page: string;
  primary: boolean;
}

export const keywordMap: KeywordTarget[] = [
  // Primary — commercial/transactional
  { keyword: "B2B Lead Generation Agency", intent: "transactional", page: "/", primary: true },
  { keyword: "B2B Lead Generation Services", intent: "commercial", page: "/services", primary: true },
  { keyword: "B2B Lead Generation Company", intent: "transactional", page: "/", primary: false },
  { keyword: "B2B Prospect Research", intent: "commercial", page: "/services/b2b-prospect-research", primary: true },
  { keyword: "B2B Lead Generation", intent: "commercial", page: "/services/b2b-lead-generation", primary: true },

  // Secondary
  { keyword: "Qualified B2B Leads", intent: "commercial", page: "/services/lead-database-building", primary: false },
  { keyword: "B2B Lead Research Services", intent: "commercial", page: "/services/b2b-prospect-research", primary: false },
  { keyword: "Decision Maker Research", intent: "commercial", page: "/services/decision-maker-research", primary: true },
  { keyword: "B2B Prospect List Building", intent: "commercial", page: "/services/lead-database-building", primary: false },
  { keyword: "B2B Database Building", intent: "commercial", page: "/services/lead-database-building", primary: false },
  { keyword: "Cold Email Outreach Services", intent: "commercial", page: "/services/cold-email-outreach", primary: true },
  { keyword: "B2B Sales Prospecting", intent: "commercial", page: "/services/b2b-prospect-research", primary: false },
  { keyword: "SaaS Lead Generation", intent: "commercial", page: "/industries/saas-lead-generation", primary: true },
  { keyword: "IT Lead Generation", intent: "commercial", page: "/industries/it-lead-generation", primary: true },

  // Long-tail — informational/commercial
  { keyword: "How to Find B2B Clients for SaaS Companies", intent: "informational", page: "/blog", primary: false },
  { keyword: "B2B Lead Generation Services for IT Companies", intent: "commercial", page: "/industries/it-lead-generation", primary: false },
  { keyword: "How to Identify B2B Decision Makers", intent: "informational", page: "/blog", primary: false },
  { keyword: "How to Build a Qualified B2B Prospect List", intent: "informational", page: "/blog", primary: false },
  { keyword: "Personalized Cold Email Outreach for Businesses", intent: "commercial", page: "/services/cold-email-outreach", primary: false },
  { keyword: "How to Generate Leads for Software Development Companies", intent: "informational", page: "/blog", primary: false },
];
