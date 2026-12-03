# Discovery Report — Contact/Lead Form Reliability

Date: 2026 (project phase 8 audit)
Branch: fix/contact-form-reliability

Read-only discovery. No code changes were made during discovery.

---

## 1. Stack

| Item | Value |
|------|-------|
| Framework | Next.js `16.4.1` (App Router) |
| Language | TypeScript (`.ts`, `.tsx`) |
| Package manager | npm (`package-lock.json`) |
| Build tool | Next.js + Turbopack (Tailwind v4 via `@tailwindcss/turbopack`) |
| Styling | Tailwind CSS v4 (`app/globals.css` with `@theme` + `@custom-variant dark`) |
| Routing | App Router (`app/**/page.tsx`, `app/**/route.ts`) |
| Hosting | Vercel (`vercel.json` present, Next.js default target) |
| Server runtime | **Yes** — API routes exist (`app/api/leads/route.ts` is a serverless Node route handler) |
| Scripts | `dev`, `build`, `start`, `lint`, `typecheck`, `test` |

**Impact:** Server-side code CAN live in `/api/*` route handlers, so a shared-secret token can be kept server-side and never exposed to the browser.

---

## 2. Project map

```
app/                     — routes (page.tsx + api/leads/route.ts + sitemap + robots + manifest)
  api/leads/route.ts     — POST lead endpoint
components/
  contact/               — ContactForm, Calendar, OptOutForm
  home/                  — homepage sections (Hero, Pipeline, Metrics, etc.)
  ui/                    — shadcn-style primitives (Button, Input, Card, etc.)
  layout/                — Navbar, Footer, Logo, LegalReviewBanner
  diagnostic/            — growth diagnostic quiz + LeadCaptureForm
  seo/                   — ServicePage, LegalPage
lib/                     — shared config + logic
  siteConfig.ts          — brand, contact email, social, nav, services
  pricing.ts             — 5 offerings + planContextMap
  validations.ts         — Zod leadSchema
  supabase-server.ts     — service-role Supabase client
  email.ts               — Resend notification helper
  rate-limit.ts          — in-memory rate limiter
  founder.ts, blog.ts, industries.ts, social-proof.ts, content.ts, seo.ts, images.ts, legal.ts, utils.ts
  *.test.ts              — Vitest tests
public/                  — logo.jpeg, svg assets
supabase/migrations/     — create_agency_leads.sql
docs/                    — DISCOVERY.md, FORM_SETUP.md, google-apps-script/
```

---

## 3. Contact flow map

### Primary contact form — `components/contact/ContactForm.tsx` (client component)
- **Fields:** `selected_plan` (select: pilot/growth/scale/commission/agency or empty), `full_name`, `work_email`, `company_name`, `project_notes` (message), `consent_given` (checkbox).
- **Pre-fill:** reads `?plan=...` via `useSearchParams` → sets `selectedPlan` + prefill message. `lib/pricing.ts` `planContextMap` maps plan ids.
- **Validation:** client-side only via HTML `required` + `type=email`. Server re-validates with Zod.
- **Submit target:** `POST /api/leads` with JSON body.
- **Payload:** `full_name`, `work_email`, `company_name`, `company_website`, `revenue_stage` (undefined), `industry_sales_motion` (undefined), `selected_challenges: []`, `recommended_roadmap` (2 strings incl. plan label), `lead_source: "contact_form"`, `project_notes`, `consent_given`.
- **Success:** `setStatus("success")` → "Message received". **Error:** `setStatus("error")` + message.
- **Silent failure issue:** `catch` around fetch catches network/parse errors; `!res.ok` throws and IS caught. No false success. **However**: no timeout, no fallback if `/api/leads` is down.

### Diagnostic form — `components/diagnostic/LeadCaptureForm.tsx`
- Similar, posts to `/api/leads` with `lead_source: "diagnostic_quiz"` and challenge arrays.

### Opt-out form — `components/contact/OptOutForm.tsx`
- Posts to `/api/leads` with a synthetic `optout@rdxrevenueagency.com` if no email. On ANY failure it still sets `success` (a swallowed-error / false-success in the opt-out path — less critical because the page also shows a direct mailto link).

---

## 4. Environment & secrets (names only, never values)

| Variable | Read in | Status in `.env.local` |
|----------|---------|------------------------|
| `NEXT_PUBLIC_SITE_URL` | `lib/siteConfig.ts` | set |
| `SUPABASE_URL` | `lib/supabase-server.ts` | set |
| `SUPABASE_SERVICE_ROLE_KEY` | `lib/supabase-server.ts` | set (prefix `sb_secre`, 41 chars) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | (declared, not read by code) | set (prefix `sb_publi`, 46 chars) |
| `RESEND_API_KEY` | `lib/email.ts` | set (prefix `re_`, 36 chars) |
| `EMAIL_FROM` | `lib/email.ts` | **EMPTY** |
| `NOTIFY_TO` | `lib/email.ts` | **EMPTY** |
| `CALENDAR_URL` | `lib/siteConfig.ts` | empty |

`.env.example` exists and lists all names. `.env.local` is git-ignored.

**Inconsistencies found:**
1. `SUPABASE_SERVICE_ROLE_KEY` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` use the NEW `sb_secret_...` / `sb_publishable_...` format. `@supabase/supabase-js` v2 classic client expects the LEGACY `eyJ...` JWT. Likely the Supabase client fails to authenticate.
2. `EMAIL_FROM` and `NOTIFY_TO` empty → even when the insert succeeds, `notifyLead()` sees no recipient and skips email.

---

## 5. Supabase usage

- Client init: `lib/supabase-server.ts` → `createClient(URL, SERVICE_ROLE_KEY, ...)`.
- Table: `agency_leads` (inserted in `app/api/leads/route.ts`).
- Columns match `supabase/migrations/...sql`.
- RLS enabled, revoked from anon/authenticated/public → inserts are service-role only (correct).

**Risk:** wrong-format service-role key → insert throws → 500 → every submission fails, no lean and no email.

---

## 6. Email/CRM/analytics

- Email: Resend (raw `fetch`). No CRM. No analytics/GA/Plausible/Hotjar/fb-pixel (grep clean). Supabase is the only DB.

---

## 7. Pricing CTA → contact

- `lib/pricing.ts` `ctaHref` = `/contact?plan=pilot|growth|scale|commission|agency`.
- `app/pricing/page.tsx` renders them. `ContactForm` reads `?plan=` and preselects. ✅ Offer is passed through.

---

## 8. Legal routes, email, anti-abuse

- Legal: `/terms-and-conditions`, `/privacy-policy`, `/cookie-policy`, `/acceptable-use-and-anti-spam`, `/opt-out`; `/terms` redirects.
- Contact email: `rdxrevenueagency@gmail.com` (matches owner).
- Honeypot: none. Captcha: none. Rate limit: `lib/rate-limit.ts` (5/hr/IP). Duplicate: same email within 24h.

---

## 9. Risks (ranked)

1. **(Critical)** Supabase service-role key wrong format → whole lead pipeline fails; no email fallback (email runs only after success insert).
2. **(Critical)** Email fire-and-forget after DB insert + empty `NOTIFY_TO`/`EMAIL_FROM` → owner never gets leads even in happy path.
3. **(High)** Single point of failure on free Supabase (paused → entire lead drops).
4. **(Medium)** `fetch` has no timeout; no mailto fallback.
5. **(Low)** Opt-out form swallows errors (always shows success).
6. **(Low)** No honeypot/captcha (mitigated by server rate limit).
