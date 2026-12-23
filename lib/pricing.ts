/**
 * Single source of truth for RDX Revenue Agency pricing packages,
 * partnership models, service conditions, and privacy/confidentiality terms.
 * All prices are in USD.
 */

export type PlanId = "pilot" | "growth" | "scale" | "commission" | "agency";

export interface PricingPackage {
  id: PlanId;
  name: string;
  price: string;
  numericPrice: number;
  prospectVolume: number;
  isOneTime: boolean;
  billingCycle: string;
  shortLine?: string;
  recommended?: boolean;
  badge?: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface PartnershipModel {
  id: PlanId;
  name: string;
  intro: string;
  features: string[];
  priceDisplay: string;
  note: string;
  ctaLabel: string;
  ctaHref: string;
}

export const pricingPackages: PricingPackage[] = [
  {
    id: "pilot",
    name: "30-Day Pilot",
    price: "$500",
    numericPrice: 500,
    prospectVolume: 300,
    isOneTime: true,
    billingCycle: "(one-time)",
    shortLine:
      "A one-time 30-day engagement for businesses testing RDX's lead generation services.",
    recommended: false,
    badge: "Paid 30-Day Pilot",
    features: [
      "One target market and defined Ideal Customer Profile (ICP)",
      "Up to 300 researched prospect records",
      "Up to 3 authorized email inboxes",
      "Personalized cold email outreach",
      "LinkedIn lead generation",
      "Follow-up management",
      "Lead qualification",
      "Appointment-setting efforts",
      "Weekly performance reports",
      "End-of-pilot performance review",
    ],
    ctaLabel: "Start Your 30-Day Pilot",
    ctaHref: "/contact?plan=pilot",
  },
  {
    id: "growth",
    name: "Growth Package",
    price: "$900",
    numericPrice: 900,
    prospectVolume: 600,
    isOneTime: false,
    billingCycle: "/month",
    recommended: true,
    badge: "Recommended",
    features: [
      "Up to 600 researched prospects monthly",
      "Up to 5 authorized email inboxes",
      "Targeted cold email campaigns",
      "LinkedIn prospecting",
      "Light cold calling to warm, engaged prospects",
      "Personalized outreach and follow-ups",
      "Lead qualification",
      "Appointment setting",
      "Weekly reporting",
      "Two agreed target segments",
    ],
    ctaLabel: "Choose Growth",
    ctaHref: "/contact?plan=growth",
  },
  {
    id: "scale",
    name: "Scale Package",
    price: "$1,500",
    numericPrice: 1500,
    prospectVolume: 1000,
    isOneTime: false,
    billingCycle: "/month",
    recommended: false,
    badge: "Multi-Market Scale",
    features: [
      "Up to 1,000 researched prospects monthly",
      "Up to 8 authorized email inboxes",
      "Multiple target markets and segments",
      "Advanced cold email outreach",
      "LinkedIn lead generation",
      "High-quality cold calling by a dedicated SDR",
      "Personalized campaigns and follow-ups",
      "Lead qualification and appointment setting",
      "Campaign optimization",
      "Weekly performance reporting and strategy reviews",
    ],
    ctaLabel: "Choose Scale",
    ctaHref: "/contact?plan=scale",
  },
];

export const partnershipModels: PartnershipModel[] = [
  {
    id: "commission",
    name: "Commission-Based Partnership",
    intro:
      "For businesses that prefer a performance-linked collaboration.",
    features: [
      "B2B prospect research",
      "Targeted lead generation",
      "Cold email and LinkedIn outreach",
      "Interested prospect identification",
      "Lead qualification",
      "Appointment setting",
      "Performance-based compensation",
    ],
    priceDisplay: "Custom Commission Structure — Let's Discuss",
    note: "Commission percentage, attribution rules, payment triggers, revenue calculations, and payment schedules are mutually agreed and documented in a separate written agreement.",
    ctaLabel: "Discuss Commission Partnership",
    ctaHref: "/contact?plan=commission",
  },
  {
    id: "agency",
    name: "Agency Partnership / White-Label Partnership",
    intro:
      "For digital marketing agencies, software development companies, IT agencies, consulting firms, and other B2B service providers who want to outsource or expand lead generation and appointment setting.",
    features: [
      "White-label lead generation services",
      "Prospect research and database building",
      "Cold email campaigns",
      "LinkedIn lead generation",
      "Decision-maker identification",
      "Appointment setting",
      "Dedicated campaign support",
      "Flexible client-based service arrangements",
      "Confidentiality and client relationship protection",
      "Custom pricing based on client volume and service requirements",
    ],
    priceDisplay: "Custom Agency Partnership Pricing — Contact Us",
    note: "Both white-label and referral-based collaboration models are available. Responsibilities, client ownership, confidentiality, revenue sharing, and payment terms are defined in a written partnership agreement.",
    ctaLabel: "Become an Agency Partner",
    ctaHref: "/contact?plan=agency",
  },
];

export const pricingConditions: string[] = [
  "All prices are in USD.",
  "The 30-day pilot is a paid engagement, not a free trial.",
  "Pilot duration begins from the agreed campaign start date.",
  "Monthly packages cover the agreed monthly service scope.",
  "Prospect record limits represent research deliverables, not guaranteed emails delivered or qualified leads.",
  "Additional inboxes, software subscriptions, paid databases, advertising, and third-party expenses are excluded unless agreed in writing.",
  "Additional services or increased volumes may require revised pricing.",
  "Campaigns depend on approved messaging, client-provided information, and authorized infrastructure.",
  "Clients must provide accurate business information, target audience details, and necessary approvals.",
  "RDX does not guarantee a fixed number of meetings, sales, customers, or revenue.",
  "Meeting targets, if agreed, must have written qualification criteria and clearly defined responsibilities.",
  "All engagements begin after the applicable agreement, payment, and onboarding requirements are completed.",
  "Monthly renewals, cancellation, refunds, and payment schedules are governed by the signed agreement.",
  "Commission-based engagements require a separate written agreement defining commission calculations, attribution, and payment terms.",
  "Agency partnerships require written confidentiality, client ownership, and revenue-sharing terms.",
];

export const privacyProtectionPoints: string[] = [
  "Client and prospect information is handled according to the applicable Privacy Policy and contractual obligations.",
  "Client business information and campaign data are treated confidentially.",
  "Prospect data is processed only for authorized and agreed business purposes.",
  "Clients must have appropriate rights to provide data and authorize outreach.",
  "Third-party platforms and tools are subject to their own terms and policies.",
  "Both parties must follow applicable data protection, privacy, and anti-spam requirements (e.g., CAN-SPAM, GDPR/UK GDPR, PECR where applicable).",
  "No unauthorized scraping, fake accounts, or prohibited automation practices.",
  "Data retention, deletion, and access responsibilities are addressed in the applicable agreement.",
];

export const planContextMap: Record<
  PlanId,
  { label: string; prefillMessage: string }
> = {
  pilot: {
    label: "30-Day Pilot — $500 (one-time)",
    prefillMessage:
      "I am interested in the 30-Day Pilot ($500 one-time paid engagement). Please share next steps for onboarding and ICP scoping.",
  },
  growth: {
    label: "Growth Package — $900/month",
    prefillMessage:
      "I would like to proceed with the Growth Package ($900/month). Here are a few details about our target markets:",
  },
  scale: {
    label: "Scale Package — $1,500/month",
    prefillMessage:
      "I would like to proceed with the Scale Package ($1,500/month) for multi-market outbound. Here are our target segments:",
  },
  commission: {
    label: "Commission-Based Partnership",
    prefillMessage:
      "I would like to discuss a Commission-Based Partnership. Here is an overview of our B2B offer and target deal profile:",
  },
  agency: {
    label: "Agency / White-Label Partnership",
    prefillMessage:
      "I am interested in an Agency / White-Label Partnership to expand lead generation and appointment setting for our clients.",
  },
};
