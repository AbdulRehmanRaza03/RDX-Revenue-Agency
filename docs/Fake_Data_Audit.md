# Fake Data Audit — Phase A

This table records every fabricated or unverifiable item found across the
website, and the action taken. Per policy, all invented proof content is removed
or gated behind `approved` flags so it never renders publicly without real data.

| # | File | Content | Action |
| --- | --- | --- | --- |
| 1 | `lib/social-proof.ts` | 6 fake testimonials (David Miller/CloudScale, Sarah Jenkins/DevStack, Marcus Vance/Apex, Elena Rostova/FinEdge, Liam Chen/OmniChannel, Rachel Adams/DataPulse) with invented quotes, metrics, and `verified: true` | Removed; `testimonials` reset to empty typed array gated by `approved` + `writtenConsent` |
| 2 | `lib/social-proof.ts` | 3 fake case studies with invented metrics (98.4%, 34 meetings, 11.4%, etc.) | Removed; `caseStudies` reset to empty typed array gated by `approved` + `nameUseConsent` |
| 3 | `lib/social-proof.ts` | Fake team member "Farhan Ali" (Data Enrichment Specialist) with invented bio | Removed |
| 4 | `lib/social-proof.ts` | Fake team bios claiming specific credentials | Rewritten to neutral descriptions; added `photoUrl` slots |
| 5 | `lib/content.ts` | `metrics[]` fake values ("97", "8", "40", "1200") | Reset to `null` ("Tracked per campaign") |
| 6 | `lib/siteConfig.ts` | Fake service `metric`/`tag` claims ("98% ICP Fit", "<2% Bounce Rate", "8-14% Positive Reply", "100% Direct Stakeholders", "100% Transparency", "98%+ Deliverability Guarantee", "Zero-bounce") | Softened to honest non-numeric labels |
| 7 | `components/home/IndustryTicker.tsx` | Fake company logos (Salesforce, HubSpot, Stripe, Snowflake, Datadog, Slack, MongoDB, Zendesk) implying endorsement | Replaced with neutral industry/business labels |
| 8 | `components/home/Metrics.tsx` | "100% human-verified", "Verified Client Delivery", "Tracked Live /mo" | Reworded to honest "Tracked per campaign" and non-claim labels |
| 9 | `components/home/Testimonials.tsx` | 5-star ratings, "Verified Pilot" badge, fake avatars | Ratings/badge removed; section gates on `approved` and hides when empty |
| 10 | `components/home/FinalCta.tsx` | "Live Pilot Architecture" with fake metrics (1,200+, 98.4%, 14–34 Calls, 100% Guaranteed) | Replaced with honest "What a Pilot Includes" deliverables list |
| 11 | `components/home/Pipeline.tsx` | "100% Primary Domain Safety" | Replaced with "Dedicated Secondary Sending Domains" |
| 12 | `components/home/OperationalPipeline.tsx` | Fabricated tools, timelines, "Day N" labels, "<2% Hard Bounce Guarantee", "75%+", "99%+", "15-minute SLA", "SOC2/GDPR/CAN-SPAM compliant", "2048-bit DKIM", "SOP-v4.2" | Rewritten to honest workflow demonstration without fabricated specifics |
| 13 | `components/home/RoiCalculator.tsx` | "$85k/year base + $15k tooling", "100% SMTP verified", "based on verified data" | Softened; added "Illustrative estimates — outcomes are not guaranteed" |
| 14 | `components/contact/Calendar.tsx` | "100% technical and strategic advice", "Responses guaranteed within 4 business hours" | Reworded to remove absolute/SLA claims |
| 15 | `app/team/page.tsx` | "Farhan Ali" owner, "7-Member", "7-person", "100% In-House Managed Execution" | Farhan removed; counts made dynamic; "100% In-House" softened |
| 16 | `app/about/page.tsx` | "100% pristine", "strictly under 2%", "99%+ primary inbox placement", "30–40 emails", "Verified Standard" badges | Reworded to honest process descriptions |
| 17 | `app/why-rdx/page.tsx` | "100% Human-verified", "97%+ Deliverability target" | Replaced with "Verified contact data" and "Dedicated sending domains" |
| 18 | `app/testimonials/page.tsx` | "5.0/5.0", "98.2%", "30-Day", star ratings, "Verified Pilot" | Removed; page gates on `approved` and shows neutral empty state |
| 19 | `app/case-studies/page.tsx` | Fake metrics grid on cards | Metrics removed; gates on `approved` |
| 20 | `app/case-studies/[slug]/page.tsx` | Fake metric rendering | Gates on `approved`; route made dynamic |
| 21 | `app/services/page.tsx` | "98%+ Verified ICP Fit", "Under 2% Bounce Rate SLA", "Zero Primary Domain Burn", "● 100% Operational" | Reworded to honest capability labels |
| 22 | `app/services/monitoring-reporting/page.tsx` | "100% transparency" | Softened to "transparent reporting" |
| 23 | `app/contact/page.tsx` | Invented founder quote, "Response within 4 business hours", "NDA protected", "Custom ICP analysis included" | Removed quote; rewrote expectations honestly |
| 24 | `components/layout/Footer.tsx` | "Outbound Engine Active · Q1 2026 Capacity" (fake live status), "Verified Case Studies" | Replaced status pill; relabeled to "Case Studies" |
| 25 | `components/home/Hero.tsx` | "100% transparent reporting" | Softened to "transparent reporting" |
| 26 | `app/sitemap.ts` | Included fake case study slugs | Filters to approved case studies only |
| 27 | `lib/blog.ts` | Industry benchmark figures used as general guidance; one description "maintain 99%+ inbox placement" | Left benchmarks as educational guidance; corrected the one overpromise |

> Note: `Agency Startup\Agency work\` is outside the website project and was not
> modified. Structured data (schema.org) was reviewed: no invented ratings,
> reviews, or numbers were present in Organization/ProfessionalService/Person
> JSON-LD (they never referenced testimonials or fake metrics).
