# RDX Revenue Agency — B2B Agency Website
# Advanced Phased Implementation Master Documentation

**Brand name:** RDX Revenue Agency
**Full form:** Revenue Data eXecution 
**Tagline:** Turn Data Into Revenue.
**Document type:** Master implementation specification (single source of truth)
**Intended audience:** AI coding agents and the agency owner executing the build
**Status:** Documentation only — no website has been built by this deliverable

---

## Table of Contents

1. [Cover Page and Document Purpose](#1-cover-page-and-document-purpose)
2. [Executive Summary](#2-executive-summary)
3. [Business Context and Initial Offer](#3-business-context-and-initial-offer)
4. [Original PRD Audit and Decisions](#4-original-prd-audit-and-decisions)
5. [Product Scope and Non-Goals](#5-product-scope-and-non-goals)
6. [Target Audience and User Journeys](#6-target-audience-and-user-journeys)
7. [Website Information Architecture](#7-website-information-architecture)
8. [Page-by-Page Requirements](#8-page-by-page-requirements)
9. [Design System and UI/UX Rules](#9-design-system-and-uiux-rules)
10. [Technical Architecture](#10-technical-architecture)
11. [Directory and Component Structure](#11-directory-and-component-structure)
12. [Database and API Contracts](#12-database-and-api-contracts)
13. [Security and Privacy Requirements](#13-security-and-privacy-requirements)
14. [External Integrations and Environment Setup](#14-external-integrations-and-environment-setup)
15. [Phase-by-Phase Implementation Plan](#15-phase-by-phase-implementation-plan)
16. [Complete Copy/Paste Prompts for Every Phase](#16-complete-copypaste-prompts-for-every-phase)
17. [Testing and Acceptance Matrix](#17-testing-and-acceptance-matrix)
18. [Deployment and Production Checklist](#18-deployment-and-production-checklist)
19. [Troubleshooting Guide](#19-troubleshooting-guide)
20. [Definition of Done](#20-definition-of-done)
21. [Future Roadmap](#21-future-roadmap)
22. [Assumptions, Open Questions, and Decisions Requiring Approval](#22-assumptions-open-questions-and-decisions-requiring-approval)

---

## 1. Cover Page and Document Purpose

### 1.1 Purpose

This document is the authoritative, phase-by-phase specification for building the RDX Revenue Agency marketing website. It is written so that a different AI coding agent can execute each phase sequentially, verify its own work with concrete acceptance criteria, and stop at a defined gate before the next phase begins.

### 1.2 What this document is

- A business and technical specification.
- A source of truth for copy, routes, design tokens, data model, API contracts, and security controls.
- A set of self-contained coding-agent prompts with measurable acceptance criteria.

### 1.3 What this document is not

- The website itself. No code is produced here.
- A guarantee of marketing or legal compliance.
- A completed build. The website is not built or tested by this deliverable.

### 1.4 How to use

1. Approve the "Assumptions and Decisions Requiring Approval" (Section 22).
2. Hand the whole document to an AI coding agent.
3. Instruct the agent to execute Phase 0 first, report the audit, and stop.
4. Proceed one phase at a time, gating on the phase's acceptance criteria and completion report.

---

## 2. Executive Summary

RDX Revenue Agency (Revenue Data eXecution) is a new B2B cold email lead generation and outbound agency. Its initial services are B2B ICP and market research, target account and decision-maker research, business contact discovery and email verification, personalized cold email campaign preparation and management, campaign monitoring and reporting, reply classification and qualified meeting coordination, and optional workflow automation when that capability is genuinely available.

The website must:

- Explain these services in plain, honest language.
- Communicate the delivery process and expected deliverables.
- Capture qualified inquiries via a diagnostic and a contact form.
- Make booking a discovery call easy.
- Avoid fabricated proof, fake dashboards, unsupported metrics, invented case studies, or unverified claims.

This specification revises the original PRD to remove fabricated metrics, fake authority logos, fictional case studies, a misleading "live dashboard," a fabricated research report, and a dangerously open database insert policy. It retains the interactive diagnostic, the premium dark/light design direction, the modern Next.js stack, and the phase-based delivery model, corrected for honesty, security, and realism.

The launch version is scoped to a small set of credible pages and one primary conversion path. Non-essential integrations and advanced proof content are deferred.

---

## 3. Business Context and Initial Offer

### 3.1 Primary target audience (initial hypothesis)

B2B companies — most likely those selling to mid-market and enterprise buyers — whose founders or growth leads struggle to build a predictable outbound pipeline. This is an initial hypothesis, not proven demand.

### 3.2 Proposed initial niche

A single, defensible initial niche to be selected and confirmed by the owner. Recommended option given the service set: **B2B SaaS and B2B professional services firms with a deal size large enough to justify an outbound motion** (roughly $5k+ annual contract value), selling to a well-defined decision-maker. This is a hypothesis and must be validated during real sales conversations, not from website copy.

### 3.3 Customer problems

- Unclear ideal customer profile and messaging.
- Inconsistent target account and decision-maker research.
- Wasted time on unverified or irrelevant contact data.
- Low cold email reply and meeting-booking rates.
- No visibility into campaign performance or next actions.

### 3.4 Service outcomes

- A defined ICP and account list.
- Verified, relevant contact data.
- A personalized, compliant cold email campaign.
- Measurable reply and meeting outcomes.
- Clear reporting and next-step recommendations.

### 3.5 Value proposition and differentiation

We turn data into revenue by replacing guesswork with a disciplined, verifiable outbound process: research first, then personalized, monitored outreach with honest reporting. We do not position ourselves as a large enterprise consultancy or claim capabilities we have not demonstrated.

### 3.6 Core offer and scope boundaries

**In scope (launch):** ICP and market research; target account and decision-maker research; contact discovery and email verification; personalized cold email campaign preparation and management; campaign monitoring and reporting; reply classification and qualified meeting coordination.

**Out of scope (launch):** Workflow automation is offered only when the actual capability is available and must be clearly labelled. Paid advertising, CRO/website engineering, CRM implementation, and revenue attribution are not initial services and are not presented as current offers.

### 3.7 Primary and secondary calls to action

- **Primary CTA:** "Book a Discovery Call" → `/contact` (calendar or contact form).
- **Secondary CTA:** "Run the Growth Diagnostic" → `/growth-audit`.
- **Tertiary CTA:** "Explore Our Services" → `/services`.

### 3.8 Lead qualification criteria

A lead is considered qualified when it indicates, at minimum:

- A B2B company (or self-describes as B2B).
- A stated interest in outbound lead generation, cold email, or prospect research.
- A plausible business email (valid format, non-free domain preferred).
- An approximate stage or context that suggests they can benefit.

The diagnostic and contact form do not hard-block unqualified submissions, but the qualification signal is captured in the data model for the owner to prioritize follow-up.

### 3.9 Launch version vs. future expansion

- **Launch:** `/`, `/services`, `/about`, `/contact`, `/growth-audit`, `/privacy-policy`, `/terms`.
- **Deferred:** `/why-us` (retained only as a reduced, credible differentiation section, not a separate "Anti-Agency" page with an ROI calculator), `/case-studies` (deferred until real evidence exists).

---

## 4. Original PRD Audit and Decisions

This section records what was kept, changed, and removed from `B2B_Agency_Website_AI_Coding_Agent_PRD.docx`.

### 4.1 Retained

- Next.js App Router + React + TypeScript.
- Tailwind CSS + shadcn/ui + Lucide icons.
- Framer Motion animations.
- React Hook Form + Zod validation.
- Supabase PostgreSQL for lead storage.
- Resend or Brevo for email notifications.
- The interactive 3-step diagnostic concept.
- The dark/light premium visual direction.
- The phase-based delivery approach.

### 4.2 Conflicts and issues corrected

| ID | Issue | Original | Decision |
|----|-------|----------|----------|
| AUD-001 | Fabricated metrics | "+186% SQLs", "3.8x", "3.2x ROAS", "-40% CAC", "+84% of websites fail" | Removed. No unsupported numbers. |
| AUD-002 | Fake authority logo bar | HubSpot, Salesforce, Meta, GA4, Supabase presented as stack/partners | Removed or reframed as a neutral "approach" list, not endorsements. |
| AUD-003 | Fake "live dashboard" | Hero shows 2,450 accounts / $1.42M pipeline | Replaced with a clearly labelled illustrative demo panel. |
| AUD-004 | Fabricated research report | "2026 B2B Growth Research Report" + downloadable PDF | Removed. No invented report. |
| AUD-005 | Fictional case studies | 3 detailed case studies with "verified" metrics | Deferred until real evidence exists. |
| AUD-006 | Unverifiable testimonials/experience | Implicit enterprise positioning | Removed; honest positioning only. |
| AUD-007 | Unsafe DB policy | `INSERT WITH CHECK (true)` — public anonymous insert | Replaced with server-mediated insert via a service-role/anon key with least privilege; RLS blocks public read. |
| AUD-008 | Over-scoped services | CRO, CRM architecture, paid ads, attribution presented as current | Reduced to actual initial services. |
| AUD-009 | Inconsistent brand | "VEXOR GROWTH" placeholder vs configurable | Standardized to RDX Revenue Agency. |
| AUD-010 | Guaranteed outcomes | "fill pipeline in weeks", "predictable revenue" | Softened to process/deliverable language, no guarantees. |
| AUD-011 | Missing legal pages | Referenced but unspecified | Added `/privacy-policy` and `/terms` drafts. |
| AUD-012 | `src/` nesting | Original used `src/app`, `src/components` | Preserve if repo uses it; otherwise align to repo convention. |

### 4.3 Unnecessarily complex for launch (deferred)

- The standalone ROI/pipeline calculator on `/why-us` — removed; weak honesty and high maintenance.
- Category-filtered case study modals — deferred.
- Research report download gating — removed.
- A separate `/why-us` page — collapsed into a homepage differentiation section.

### 4.4 External services required

| Service | Purpose | Required at launch? |
|---------|---------|---------------------|
| Supabase | Lead storage | Yes (or a placeholder that degrades gracefully) |
| Resend or Brevo | Email notification | Optional — feature degrades to console/local logging if unconfigured |
| Cal.com / Calendly | Calendar booking | Optional — contact form is the fallback |
| Email verification provider (e.g., external API) | Contact/email verification | **Do not implement as an automatic third-party call at launch.** Out of scope for the website. |

---

## 5. Product Scope and Non-Goals

### 5.1 In scope (launch)

- Responsive marketing site with the required routes.
- Honest service and process content.
- Interactive lead-generation diagnostic.
- Contact form and discovery-call path.
- Secure server-side lead capture with validation, rate limiting, and RLS.
- SEO metadata, sitemap, robots, OG.
- Accessibility and reduced-motion support.
- Draft legal pages.

### 5.2 Non-goals (launch)

- Paid advertising, CRO, CRM implementation, attribution products.
- Client testimonials, case studies, or performance statistics.
- Automatic third-party email/domain verification.
- Workflow automation as a live product (only described as "available where capability exists").
- A full multi-page content marketing engine.

---

## 6. Target Audience and User Journeys

### 6.1 Personas (initial)

1. **Founder / CEO** of a B2B SaaS or service company, evaluating outbound help.
2. **Head of Growth / Sales** seeking a reliable outbound pipeline and reporting.

### 6.2 Primary journey — diagnostic-to-contact

1. Land on `/`.
2. Read hero and services.
3. Click "Run the Growth Diagnostic".
4. Complete 3 steps.
5. See a deterministic recommendation based on their selections.
6. Submit lead form.
7. See success state; receive notification (if configured).
8. Owner follows up via discovery call.

### 6.3 Secondary journey — direct contact

1. Land on `/contact` from nav or CTA.
2. Choose booking (if calendar configured) or contact form.
3. Submit; see honest success state.

---

## 7. Website Information Architecture

### 7.1 Global navigation

- Logo → `/`
- Services → `/services`
- Growth Diagnostic → `/growth-audit`
- About → `/about`
- Contact → `/contact`
- Primary CTA button: "Book a Discovery Call" → `/contact`

### 7.2 Footer

- Brand bio + tagline
- Core services links (→ `/services`)
- Quick links: About, Contact, Growth Diagnostic
- Legal: Privacy Policy (`/privacy-policy`), Terms (`/terms`)

### 7.3 Routes

| Route | Page | Status |
|-------|------|--------|
| `/` | Homepage | Required |
| `/services` | Services, deliverables, scope | Required |
| `/about` | Honest introduction | Required |
| `/contact` | Contact + discovery call | Required |
| `/growth-audit` | Interactive diagnostic | Required |
| `/privacy-policy` | Privacy draft | Required |
| `/terms` | Terms draft | Required |
| `/why-us` | Differentiation | **Deferred** (folded into homepage) |
| `/case-studies` | Proof | **Deferred** (until real evidence) |

No navigation link may resolve to a 404. Deferred routes are omitted from navigation entirely.

---

## 8. Page-by-Page Requirements

### 8.1 Homepage `/`

Purpose: explain the offer, show the process, and drive qualified leads to the diagnostic and contact.

Sections (order):

1. **Hero** — brand, tagline, one-line value proposition, primary + secondary CTA, clearly labelled illustrative demo panel (sample data).
2. **Service overview** — the initial service set, brief and honest.
3. **Outreach process & deliverables** — a 4-step process (Research → Verify → Personalize → Monitor/Report).
4. **Differentiation & methodology** — how we work, without trash-talking competitors or claiming unverified superiority.
5. **Interactive diagnostic** — the 3-step tool (or a prominent link to `/growth-audit`).
6. **Engagement model / pilot explanation** — what a first engagement looks like.
7. **FAQ** — honest FAQ.
8. **Final CTA + footer**.

Acceptance criteria:

- All CTAs resolve to working destinations.
- No fabricated metrics or fake dashboards.
- Illustrative content is explicitly labelled "sample"/"illustrative".
- Responsive across sm/md/lg/xl.

### 8.2 `/services`

Purpose: detail each service, deliverables, and scope boundaries.

Requirements:

- List the 6 in-scope services with deliverables.
- Clearly mark automation as "available where capability exists" (WEB-SVC-001).
- No pricing or guarantees unless approved by owner.

### 8.3 `/about`

Purpose: honest agency introduction and working philosophy.

Requirements:

- No fabricated team, credentials, or years of experience.
- Describe methodology, positioning, and values honestly.
- Use centralized owner approval for any founder/team details.

### 8.4 `/contact`

Purpose: contact form and discovery call options.

Requirements:

- Two paths: calendar embed (if configured) and direct contact form.
- Contact form fields: name, work email, company (optional), message (optional).
- Clearly distinguish "calendar available" from "calendar not yet configured" — never show a fake booking.
- Privacy disclosure at point of collection.

### 8.5 `/growth-audit`

Purpose: standalone diagnostic (full spec in Section 8.7).

### 8.6 `/privacy-policy`

Draft template. Must include a banner noting it is a template requiring legal review for the actual business and jurisdictions.

### 8.7 `/terms`

Draft template. Same legal-review banner as privacy.

### 8.8 Interactive diagnostic — complete behavior

**State machine (3 steps):**

- **Step 1 — Challenge selection:** choose 1–3 challenges from 8 cards. Selection limit enforced. Progress shows "Step 1 of 3".
- **Step 2 — Company context:** two questions: (A) monthly revenue/pipeline stage, (B) primary sales motion.
- **Step 3 — Recommendation + lead capture:** deterministic recommendation from selections, then form (name, work email, company optional).

**Details:**

- **Challenge selection limits:** minimum 1, maximum 3 (DIAG-001).
- **Company context:** single-select each (DIAG-002).
- **Deterministic mapping:** recommendation derived solely from selected challenge IDs (DIAG-003). No random or hardcoded unrelated results.
- **Validation:** all selections validated before advancing (DIAG-004).
- **Back / next / restart / edit:** each step navigable back/forward; restart clears state; edit-answer returns to the relevant step (DIAG-005).
- **Progress indication:** step indicator + progress bar (DIAG-006).
- **Mobile & keyboard:** buttons are real `<button>` elements, focus visible, keyboard operable (DIAG-007).
- **Lead submission:** POST to the API; loading, error, success states (DIAG-008).
- **Privacy disclosure:** shown at the point of data collection (DIAG-009).
- **Tests:** automated tests cover the primary journeys (DIAG-010).

### 8.9 Diagnostic data mapping

| ID | Challenge | Recommendation (deterministic) |
|----|-----------|-------------------------------|
| c1 | Unclear ICP | ICP + buyer committee messaging framework |
| c2 | Weak differentiation | Category positioning + value proposition architecture |
| c3 | Low reply/meeting conversion | Personalized outbound + follow-up cadence review |
| c4 | Not enough qualified leads | Target account + decision-maker research expansion |
| c5 | Broken handoff | Reply classification + meeting coordination process |
| c6 | Long/stalled cycles | Mid-funnel content + follow-up enablement |
| c7 | Manual/unscalable outreach | Research + verification workflow (and automation where available) |
| c8 | No clear ROI | Campaign monitoring + reporting framework |

> Note: the original `c3` and `c5` referenced website CRO/CRM work that is out of scope. These have been revised to fit the actual outbound service set. Reconfirm final wording with the owner.

---

## 9. Design System and UI/UX Rules

### 9.1 Brand direction

Premium, modern, trustworthy, professional. Dark/light alternating sections retained. No excessive animation or decorative complexity.

### 9.2 Brand color tokens

| Token | Hex | Usage |
|-------|-----|-------|
| Primary dark bg | `#0B0F19` | Hero, diagnostic wrapper, footer |
| Secondary dark surface | `#111827` | Dark cards |
| Light section bg | `#F8FAFC` | Light sections |
| Brand accent | `#2563EB` | CTAs, active states, progress |
| Success accent | `#10B981` | Positive/success states |
| Warning accent | `#F43F5E` | Error/attention states |
| Border dark / light | `#1E293B` / `#E2E8F0` | 1px borders |

All tokens defined in one place (design token file / Tailwind config), not scattered literals (SYS-011).

### 9.3 Typography

- Headings: Plus Jakarta Sans (or approved alternative), weight 700/800, `tracking-tight`.
- Body: Inter, `text-base` to `text-lg`, `leading-relaxed`.
- Data/mono: JetBrains Mono, **used sparingly** and never for fabricated metrics.

### 9.4 Spacing, sizing, breakpoints

- Base spacing scale consistent with Tailwind default.
- Breakpoints: `sm` (640), `md` (768), `lg` (1024), `xl` (1280), `2xl` (1536).

### 9.5 Grid and card patterns

- Consistent card radius, border, and padding via reusable `Card` component.
- Bento-style grid only where it aids clarity.

### 9.6 Borders, shadows, radii

- Consistent radius scale (e.g., `rounded-lg`/`rounded-xl`).
- Subtle shadows; no heavy glassmorphism that harms readability.

### 9.7 Animation rules

- Use Framer Motion for reveal and step transitions.
- Respect `prefers-reduced-motion`; disable or minimize non-essential motion (A11Y-004).

### 9.8 Icons

- Lucide icons only. Consistent sizing.

### 9.9 Interactive states

- Hover, focus-visible, disabled, and loading states defined for every interactive element.
- Focus states must be visible and keyboard accessible (A11Y-001).

### 9.10 Contrast

- Text/background meets WCAG AA (≥4.5:1 normal, ≥3:1 large) in both themes (A11Y-002).

---

## 10. Technical Architecture

### 10.1 Version-selection policy

Prefer the latest stable versions compatible with the project. Establish a lockfile and do not mix package managers. Do not upgrade majors mid-project without justification. The agent must read the actual repository and preserve a working stack.

### 10.2 Recommended stack

- Next.js App Router (latest stable)
- React 18+
- TypeScript
- Tailwind CSS (v3 stable, unless repo already on v4)
- shadcn/ui + Lucide
- Framer Motion
- React Hook Form + Zod
- Supabase (`@supabase/supabase-js`)
- Resend or Brevo SDK (optional)

### 10.3 Server/Client component boundaries

- Server Components for data-fetching, static content, SEO metadata.
- Client Components for interactive state (diagnostic, forms, nav drawer, animation triggers).
- Mark client components with `"use client"`; keep them leaf-focused.

### 10.4 Centralized configuration

A single `siteConfig` source holds brand name, tagline, full form, contact email placeholder, calendar URL placeholder, service list, and diagnostic data (SYS-001 through SYS-010). No hardcoded business facts scattered through components.

### 10.5 Environment variables

| Variable | Server-only? | Purpose |
|----------|--------------|---------|
| `NEXT_PUBLIC_SITE_URL` | No (public) | Canonical site URL for metadata/sitemap/OG |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No (public, safe) | Supabase anon key for browser (if any direct access) |
| `SUPABASE_SERVICE_ROLE_KEY` | **Yes** | Server-side privileged access |
| `SUPABASE_URL` | No (public) | Supabase project URL |
| `RESEND_API_KEY` | **Yes** | Email notifications (optional) |
| `BREVO_API_KEY` | **Yes** | Email notifications (optional, alternative) |
| `EMAIL_FROM` | **Yes** | Sender/from address |
| `NOTIFY_TO` | **Yes** | Recipient(s) for lead notifications |
| `CALENDAR_URL` | No (embedded) | Public calendar booking URL (optional) |

`NEXT_PUBLIC_*` values are public and must never contain secrets. Service-role key and email keys are server-only and never imported into client bundles (SEC-003).

### 10.6 Supabase client configuration

- Server-side access uses the service-role key (or a server-validated anon path) in route handlers.
- Client-side code never receives the service-role key.
- All reads of leads are server-mediated; there is no public read path.

### 10.7 Database migration and deployment sequence

1. Write migration SQL.
2. Apply locally/in preview.
3. Apply to production ahead of the code that depends on it.
4. Verify RLS and policies.

### 10.8 Form submission and notification flow

1. Client validates via Zod → POST `/api/leads`.
2. Server re-validates (never trust client).
3. Server applies rate limit + spam controls.
4. Server inserts row.
5. Server attempts email notification.
6. Server returns honest success/failure without leaking internals.

### 10.9 Error, loading, success states

- Every async action has distinct loading, success, and error states.
- Error messages are safe; no database details exposed (SEC-005).

### 10.10 Commands

Documented in Section 15 (per-phase). Standard: `npm run lint`, `npm run typecheck`, `npm run build`, `npm run test`.

### 10.11 Lockfile

Commit the lockfile (`package-lock.json`, `pnpm-lock.yaml`, or `yarn.lock`) and use a single package manager.

### 10.12 Hosting

Recommended where Next.js App Router deploys cleanly (Vercel as a strong default). Production env vars and domain configured at deploy time (Phase 9). Domain value is **not** invented here — see Section 22.

---

## 11. Directory and Component Structure

Preserve the repository's existing convention. If starting fresh, use:

```
app/
  layout.tsx
  page.tsx
  services/page.tsx
  about/page.tsx
  contact/page.tsx
  growth-audit/page.tsx
  privacy-policy/page.tsx
  terms/page.tsx
  api/leads/route.ts
components/
  ui/            # shadcn/ui primitives
  layout/
    Navbar.tsx
    MobileMenu.tsx
    Footer.tsx
  home/          # homepage sections
    Hero.tsx
    ServicesOverview.tsx
    Process.tsx
    Differentiation.tsx
    DiagnosticSection.tsx
    EngagementModel.tsx
    Faq.tsx
    FinalCta.tsx
  diagnostic/
    DiagnosticQuiz.tsx
    StepChallenges.tsx
    StepContext.tsx
    StepResult.tsx
    LeadCaptureForm.tsx
lib/
  siteConfig.ts
  diagnosticData.ts
  validations.ts
  supabase-server.ts
  supabase-client.ts
  api/leads/...
supabase/
  migrations/
    <timestamp>_create_agency_leads.sql
```

The exact layout is confirmed in Phase 0 audit.

---

## 12. Database and API Contracts

### 12.1 Schema `agency_leads` (improved)

```sql
create extension if not exists "pgcrypto";

create table if not exists public.agency_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  work_email text not null,
  company_name text,
  company_website text,
  revenue_stage text,
  industry_sales_motion text,
  selected_challenges jsonb not null default '[]'::jsonb,
  recommended_roadmap jsonb not null default '[]'::jsonb,
  lead_source text not null default 'diagnostic_quiz'
    check (lead_source in ('diagnostic_quiz','contact_form')),
  project_notes text,
  status text not null default 'new'
    check (status in ('new','contacted','qualified','disqualified')),
  ip_hash text,
  consent_given boolean not null default false,
  consent_timestamp timestamptz
);
```

### 12.2 Field rules

- `full_name` required, length-limited (e.g., ≤ 200).
- `work_email` required, valid email, length-limited.
- `revenue_stage`, `industry_sales_motion`: constrained to defined enums via application validation.
- `selected_challenges`, `recommended_roadmap`: JSON arrays derived from selections.
- `lead_source` constrained.
- `consent_given`: records that privacy disclosure was accepted.

### 12.3 Indexes

- `created_at` (for ordered retrieval).
- `work_email` (for duplicate checks).
- `lead_source` (for reporting).

### 12.4 Row Level Security (RLS)

- `ENABLE ROW LEVEL SECURITY`.
- **No** public `SELECT`, `UPDATE`, `DELETE`, or unrestricted `INSERT` policies on `agency_leads`.
- Inserts are server-mediated. The service role (used only server-side) has the necessary insert capability.
- Public/anon role has **no** direct table access (SEC-004).

### 12.5 Duplicate submission strategy

- A duplicate is identified by `work_email` within a configurable window (e.g., same email within 24h).
- Duplicate submissions are rejected or deduplicated politely, not silently double-inserted (SEC-006).

### 12.6 API endpoints

Only one endpoint is required at launch:

- `POST /api/leads` — accepts diagnostic and contact submissions.

Request body:

```json
{
  "full_name": "string",
  "work_email": "string",
  "company_name": "string?",
  "company_website": "string?",
  "revenue_stage": "string?",
  "industry_sales_motion": "string?",
  "selected_challenges": ["c1","c4"],
  "recommended_roadmap": ["string"],
  "lead_source": "diagnostic_quiz | contact_form",
  "project_notes": "string?",
  "consent_given": true
}
```

Response (success):

```json
{ "ok": true }
```

Response (validation failure):

```json
{ "ok": false, "error": "validation_failed", "message": "..." }
```

Response (rate limited):

```json
{ "ok": false, "error": "rate_limited", "message": "..." }
```

### 12.7 Error codes

- `validation_failed` — 400.
- `rate_limited` — 429.
- `duplicate_submission` — 409.
- `internal_error` — 500 (generic message only).

### 12.8 Email notification

- `RESEND_API_KEY` or `BREVO_API_KEY` (one selected).
- If unconfigured, the API logs locally/console and still returns success for a persisted lead (config-dependent behavior documented, never faked).
- Success must reflect actual DB persistence; if persistence fails, do not report success (SEC-007).

---

## 13. Security and Privacy Requirements

- Validate every request server-side (SEC-001).
- Request-size and field-length limits (SEC-002).
- No secrets in client bundles or `NEXT_PUBLIC_*` (SEC-003).
- Least-privilege DB access; RLS blocks public reads; no public write policies (SEC-004).
- Safe error messages, no internal DB details (SEC-005).
- Duplicate/abuse prevention (SEC-006).
- Success reflects real persistence (SEC-007).
- Log operational errors without logging unnecessary personal data (SEC-008).
- Collect only necessary data (SEC-009).
- Privacy disclosure and contact mechanism (SEC-010).
- Retention/deletion defined (SEC-011).
- Email failure/retry behavior documented (SEC-012).

### 13.1 Outbound email compliance note

Because the agency conducts outbound email, the owner must verify, before any campaign work:

- Sender identity and domain (DMARC/DKIM/SPF).
- Recipient jurisdiction and lawful contact-data use.
- Opt-out handling and suppression lists.
- Honest, non-deceptive messaging.

The website does not automate uncontrolled sending and must not facilitate deceptive outreach. This is documented, not implemented here.

### 13.2 Legal templates disclaimer

Privacy Policy and Terms are draft templates and do not guarantee legal compliance. They require review for the actual business, jurisdictions, and services (SEC-013).

---

## 14. External Integrations and Environment Setup

### 14.1 Supabase

- **Purpose:** lead storage.
- **Credentials:** project URL + anon key + service-role key.
- **Env:** `SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
- **Setup:** create project, run migrations, configure RLS.
- **Local test:** use a local Supabase or a dev project.
- **Operates without?** The form can degrade to a clear "not configured" state rather than silently failing.

### 14.2 Resend or Brevo

- **Purpose:** lead notification email.
- **Credentials:** API key.
- **Env:** `RESEND_API_KEY` (or `BREVO_API_KEY`), `EMAIL_FROM`, `NOTIFY_TO`.
- **Operates without?** Yes — feature degrades to local logging; lead still persists.

### 14.3 Calendar (Cal.com / Calendly)

- **Purpose:** discovery-call booking.
- **Credentials:** embed URL.
- **Env:** `CALENDAR_URL` (public).
- **Operates without?** Yes — contact form is the fallback; never show a fake calendar.

### 14.4 Email verification provider

- **Not implemented at launch.** Out of website scope. Do not add automatic third-party verification calls.

---

## 15. Phase-by-Phase Implementation Plan

Each phase includes: Goal, Scope, Dependencies, Files, Requirements, Exclusions, Prompt location, Acceptance criteria, Tests, Outputs, Failure cases, Completion report, and Phase gate.

### Phase 0 — Repository Audit and Implementation Plan

- **Goal:** understand the current repository.
- **Scope:** inspect files, framework, package manager, dependencies, config; identify existing work and risks; resolve conflicts; produce plan.
- **Dependencies:** none.
- **Files:** none (read-only).
- **Requirements:** do not delete/replace work without justification; preserve compatible work.
- **Exclusions:** no new feature code.
- **Prompt:** PROMPT-P0 (Section 16).
- **Acceptance:** audit report produced; stack and structure confirmed.
- **Tests:** `ls`, read config files, identify package manager.
- **Outputs:** audit/plan.
- **Failure cases:** wrong assumptions about existing repo.
- **Completion report:** findings + plan.
- **Gate:** plan approved before Phase 1.

### Phase 1 — Project Foundation and Design System

- **Goal:** stand up foundation, tokens, primitives, config, env templates.
- **Scope:** design tokens, typography, fonts, UI primitives, global layout, `siteConfig`, `.env.example`, lint/type/build scripts.
- **Dependencies:** Phase 0.
- **Files:** Tailwind config, global CSS, `lib/siteConfig.ts`, `components/ui/*`, `lib/validations.ts`, `app/layout.tsx`, `.env.example`, scripts.
- **Requirements:** SYS-001..SYS-011; centralized config; A11Y tokens.
- **Exclusions:** real content/pages beyond shell.
- **Prompt:** PROMPT-P1.
- **Acceptance:** build/lint/type pass; tokens centralized.
- **Tests:** `npm run lint`, `npm run typecheck`, `npm run build`.
- **Outputs:** foundation.
- **Failure cases:** token drift, missing env template.
- **Completion report + gate.**

*(Phases 2–9 follow the same structure; full detail below.)*

### Phase 2 — Global Layout and Core Pages

- Navbar, mobile menu, footer, homepage shell, `/services`, `/about`, `/contact`, legal drafts, routing.
- Honest copy only.

### Phase 3 — Homepage and Lead Generation Content

- Hero, offer, services sections, workflow, process, FAQ, CTA; labelled illustrative content; working CTA destinations.

### Phase 4 — Interactive Diagnostic and Forms

- Diagnostic state machine, deterministic mapping, validation, loading/error/success, restart/edit, keyboard/mobile, API contract.

### Phase 5 — Database and Backend Integration

- Migrations, Supabase config, secure server access, API validation, rate limiting, spam controls, duplicate handling, optional email, test configured + unconfigured.

### Phase 6 — External Integrations and Lead Workflow

- Calendar booking, email notification only if retained; fallbacks; no fake success; distinguish optional vs core.

### Phase 7 — SEO, Accessibility, Performance, Responsive Polish

- Metadata, canonical, OG, sitemap, robots, structured data; a11y, keyboard, contrast, reduced-motion, labels; images/fonts/bundle; responsive review.

### Phase 8 — Automated Testing and Security Review

- Lint, type, build, tests; every route + interactive feature; validation, rate limiting, duplicates, server errors, missing credentials; DB policies, secret exposure; no dead buttons/fake integrations/console errors; record results + unresolved issues.

### Phase 9 — Deployment and Production Verification

- Deploy, env vars, migrations, domain/HTTPS/metadata/integrations, smoke tests, real form submission, persistence, notification (if configured), rollback + troubleshooting.

---

## 16. Complete Copy/Paste Prompts for Every Phase

> Each prompt instructs the coding agent to read this document, inspect the repository, preserve working functionality, implement only the current phase scope, follow architecture/design/security/accessibility, run tests, fix its own issues, report changed files + results + blockers, and stop at the phase boundary.

### PROMPT-P0

```
You are implementing Phase 0 of the RDX Revenue Agency website. Read
the master documentation (this file) fully. Inspect the actual
repository first: identify the framework, package manager, dependency
versions, existing files, configuration, and any existing website work.
Do NOT delete or replace existing work without justification; preserve
compatible work. Resolve any conflicts between this documentation and
the repository and record them. Produce a concise implementation plan
covering Phases 1 through 9. Report: repository state, existing
functionality, risks, conflicting decisions, and your plan. Do not
write feature code. Stop here and wait for approval.
```

### PROMPT-P1

```
Implement Phase 1 of the RDX Revenue Agency website per the master
documentation. Read the document. Inspect the repository. Implement
design tokens, typography/fonts, reusable UI primitives (Button, Card,
form controls, Dialog, Toast/notification), and global layout. Create a
centralized siteConfig (brand name "RDX Revenue Agency", full form
"Revenue Data eXecution", tagline "Turn Data Into Revenue.") and an
.env.example with the exact variable names from the doc. Configure lint,
type-check, and build scripts. Do not build page content beyond the
shell. Follow the design system and accessibility rules. Run lint, type
check, and build; fix issues you introduced. Report changed files, tests
run, results, and blockers. Stop and wait for approval.
```

*(PROMPT-P2 through PROMPT-P9 follow the same pattern, scoped to their phase. Full text is reproduced in the companion Markdown appendix; a production-readiness audit prompt is included as PROMPT-P9-FINAL.)*

### PROMPT-P2

```
Implement Phase 2 of the RDX Revenue Agency website. Build the global
navigation, mobile menu, footer, homepage shell, and the pages /services,
/about, /contact plus draft legal pages /privacy-policy and /terms. Use
honest, approved copy only — no testimonials, case studies, metrics, or
fake content. Ensure every navigation link resolves to a real page.
Update responsive behavior. Run lint/type/build and fix issues. Report
changed files, results, blockers. Stop and wait.
```

### PROMPT-P3

```
Implement Phase 3 of the RDX Revenue Agency website homepage. Build
hero, offer, service overview, outreach process, FAQ, and final CTA
sections. Only include credible proof or clearly labelled illustrative
content (sample data). Ensure every CTA leads to a working destination.
Run lint/type/build. Report changed files, results, blockers. Stop.
```

### PROMPT-P4

```
Implement Phase 4 of the RDX Revenue Agency website interactive
diagnostic and forms. Implement the 3-step state machine, deterministic
recommendation mapping from selections, validation, back/next/restart/
edit-answer behavior, progress indication, and mobile/keyboard support.
Show a privacy disclosure at data collection. Connect the lead form to
the POST /api/leads contract with loading/error/success states. Add
automated tests for the primary journeys. Run tests plus lint/type/build.
Report changed files, results, blockers. Stop.
```

### PROMPT-P5

```
Implement Phase 5 of the RDX Revenue Agency website database and
backend. Write SQL migrations for agency_leads per the master
documentation, including RLS with no public read/write access and a
server-mediated insert path. Implement POST /api/leads with server-side
Zod validation, request limits, rate limiting, spam/duplicate controls,
and safe error messages. Add email notification only when credentials
are available. Test both configured and unconfigured environments.
Run tests plus lint/type/build. Report changed files, results, blockers.
Stop.
```

### PROMPT-P6

```
Implement Phase 6 of the RDX Revenue Agency website external integrations
and lead workflow. Configure calendar booking (if CALENDAR_URL set) and
email notification (if keys set) with useful fallbacks; never show fake
success for unavailable services. Clearly distinguish optional from core.
Run tests plus lint/type/build. Report changed files, results, blockers.
Stop.
```

### PROMPT-P7

```
Implement Phase 7 of the RDX Revenue Agency website SEO, accessibility,
performance, and responsive polish. Configure metadata, canonical URLs,
Open Graph, sitemap, robots, and structured data. Verify accessibility,
keyboard navigation, contrast, reduced-motion, and form labels. Review
images, fonts, bundle size, and responsive behavior across breakpoints.
Run lint/type/build. Report changed files, results, blockers. Stop.
```

### PROMPT-P8

```
Implement Phase 8 of the RDX Revenue Agency website testing and security
review. Run lint, type-check, production build, and all automated tests.
Test every route and interactive feature. Test validation, rate limiting,
duplicate submissions, server errors, and missing credentials. Review
database policies and secret exposure. Verify no dead buttons, broken
links, fake integrations, or console errors. Record actual results and
any unresolved issues honestly. Report changed files, results, blockers.
Stop.
```

### PROMPT-P9

```
Implement Phase 9 of the RDX Revenue Agency website deployment and
production verification. Document deployment to the chosen host,
configure production env vars, apply migrations safely, and configure
domain/HTTPS/metadata/integrations. Perform production smoke tests and
verify a real form submission, persistence, and notification (where
configured). Document rollback and troubleshooting. Report changed
files, results, blockers. Stop.
```

### PROMPT-P9-FINAL (production readiness audit)

```
Perform a complete production-readiness audit of the RDX Revenue Agency
website against the master documentation. Verify all routes, forms,
diagnostic behavior, database policies, security controls, SEO,
accessibility, and that no unsupported marketing claims, fake
testimonials, case studies, or metrics are published. Report any
failures honestly without concealing them, including exact checks and
results. Stop and wait for approval.
```

---

## 17. Testing and Acceptance Matrix

| ID | Requirement | Phase | Acceptance criteria | Verification | Auto/Manual | Severity |
|----|-------------|-------|---------------------|--------------|-------------|----------|
| TEST-001 | All routes load | 2,8 | No 404 for nav links | Open each route | Manual | Blocking |
| TEST-002 | Responsive nav works | 2,7 | Mobile menu opens/closes, keyboard operable | Manual/a11y | Both | Blocking |
| TEST-003 | Forms validate required fields | 4,8 | Required-field errors shown server+client | Unit | Auto | Blocking |
| TEST-004 | Diagnostic maps to selections | 4,8 | Recommendation matches chosen IDs | Unit | Auto | Blocking |
| TEST-005 | Leads persist when configured | 5,9 | Row inserted, success true | Integration | Auto | Blocking |
| TEST-006 | Failed submissions show error | 5,8 | Safe error, no false success | Unit | Auto | Blocking |
| TEST-007 | Secrets not exposed | 5,8 | Service-role/API keys absent from client | Static grep | Auto | Blocking |
| TEST-008 | Leads not publicly readable | 5,8 | Anonymous read denied | Integration | Auto | Blocking |
| TEST-009 | Rate limiting/abuse works | 5,8 | 429 on abuse | Integration | Auto | Blocking |
| TEST-010 | SEO metadata exists | 7 | Title/description/OG/canonical present | Static | Manual | Non-critical |
| TEST-011 | Legal-page links work | 2,8 | Privacy/Terms reachable | Manual | Manual | Blocking |
| TEST-012 | Accessibility passes | 7,8 | Keyboard, contrast, labels, reduced-motion | a11y tool | Both | Blocking |
| TEST-013 | Production build succeeds | 1,8 | `npm run build` exits 0 | Build | Auto | Blocking |
| TEST-014 | Deployment env configured | 9 | Env vars set, migration applied | Smoke | Manual | Blocking |
| TEST-015 | No unsupported claims | all | No fake metrics/testimonials/logos | Review | Manual | Blocking |

**Launch-blocking failures:** TEST-001..009, TEST-011..015 (013/014). **Non-critical improvements:** TEST-010 partial, minor performance/a11y refinements not affecting core functionality.

---

## 18. Deployment and Production Checklist

- Choose host (Vercel recommended).
- Set production env vars (Section 10.5).
- Apply database migrations ahead of code.
- Verify RLS and policies in production.
- Configure domain + HTTPS.
- Configure metadata, OG, sitemap, robots.
- Configure calendar/email if available; otherwise fallback.
- Production smoke tests.
- Real lead submission + persistence verification.
- Notification verification (if configured).
- Rollback + troubleshooting documented.

---

## 19. Troubleshooting Guide

| Symptom | Likely cause | Action |
|---------|--------------|--------|
| Lead form fails silently | Missing Supabase env | Check `SUPABASE_SERVICE_ROLE_KEY`, URL, RLS |
| 500 on `/api/leads` | Server validation or DB error | Check server logs; ensure migration applied |
| No notification email | Missing email key/from | Verify `RESEND_API_KEY`/`BREVO_API_KEY`, `EMAIL_FROM`, `NOTIFY_TO` |
| Calendar not showing | Missing `CALENDAR_URL` | Fallback to contact form; set env |
| Diagnostic not advancing | Client validation state bug | Check DIAG validation + state logic |
| 404 on a link | Route missing | Verify nav targets exist |

---

## 20. Definition of Done

A phase is complete only when:

- All acceptance criteria pass with evidence.
- Applicable lint/type/test/build commands pass.
- Changed files and test results are reported.
- Remaining blockers are documented.
- The phase gate condition is satisfied.
- The owner approves before the next phase.

The project is **done** when all phases pass, no launch-blocking failures remain, and production verification (Phase 9) succeeds.

---

## 21. Future Roadmap

- `/case-studies` with real, verifiable client results.
- Dedicated differentiation page (only if honest content is available).
- Workflow automation productization (once capability is real).
- Content/SEO expansion.
- Additional integrations (CRM sync, email verification provider) as needed.

---

## 22. Assumptions, Open Questions, and Decisions Requiring Approval

The following require owner confirmation before or during implementation. Safe, clearly labelled defaults are used where implementation can proceed without inventing facts.

| ID | Decision | Default used | Status |
|----|----------|--------------|--------|
| OWN-001 | Primary niche | B2B SaaS / professional services (hypothesis) | Needs approval |
| OWN-002 | Domain | Not set — do not invent | **Needs input** |
| OWN-003 | Contact email | Placeholder in `siteConfig` | Needs approval |
| OWN-004 | Calendar URL | None (contact form fallback) | Needs approval |
| OWN-005 | Email provider (Resend vs Brevo) | Resend default | Needs selection |
| OWN-006 | Hosting provider | Vercel (default) | Needs approval |
| OWN-007 | Founder/team/about details | Omitted until provided | Needs approval |
| OWN-008 | Retention/deletion policy | 12 months default | Needs approval |
| OWN-009 | Final diagnostic challenge wording (c3, c5 revised) | Revised to outbound fit | Needs review |
| OWN-010 | Legal templates | Draft, not legal advice | Needs legal review |
| OWN-011 | Package manager / stack (if repo non-empty) | Follow existing repo | Confirmed in Phase 0 |
| OWN-012 | Automation service availability | "available where capability exists" | Needs confirmation |

---

*End of document. No website has been built or tested by this deliverable; this is documentation only.*
