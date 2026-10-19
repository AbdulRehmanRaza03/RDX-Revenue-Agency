# RDX Revenue Agency — Deployment Guide (Phase 9)

This document covers deploying the website to production, configured per the
master documentation (Section 18 / PROMPT-P9).

---

## 1. Recommended host: Vercel

Vercel is the recommended host (Section 10.12) because Next.js App Router
deploys cleanly there, including API routes, serverless functions, and
automatic HTTPS.

---

## 2. Pre-deployment checklist

Complete these BEFORE deploying:

- [ ] Supabase project created + `agency_leads` migration applied
- [ ] `.env.local` tested locally (lead form persists a row)
- [ ] Real logo added (replace the temporary "RX" placeholder)
- [ ] OG image created (`public/og-image.png`, 1200×630)
- [ ] Real domain purchased (avoid the `.example` placeholder)
- [ ] Confirm `siteConfig.siteUrl` matches the production domain

---

## 3. Environment variables (Section 10.5)

Set these in **Vercel → Project → Settings → Environment Variables**:

| Variable | Server-only? | Required? | Notes |
|----------|--------------|-----------|-------|
| `NEXT_PUBLIC_SITE_URL` | No | Yes | `https://yourdomain.com` |
| `SUPABASE_URL` | No | Yes | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | **Yes** | Yes | Never in `NEXT_PUBLIC_*` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No | Optional | Public, safe |
| `RESEND_API_KEY` | **Yes** | Optional | Email notifications |
| `EMAIL_FROM` | **Yes** | Optional | Sender address |
| `NOTIFY_TO` | **Yes** | Optional | Recipient email |
| `CALENDAR_URL` | No | Optional | Cal.com/Calendly URL |

> ⚠️ Mark `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `EMAIL_FROM`, and
> `NOTIFY_TO` as **server-only** (Vercel setting) so they are never exposed.

---

## 4. Database migration (before code)

1. Open Supabase dashboard → **SQL Editor**.
2. Run `supabase/migrations/20261017000000_create_agency_leads.sql`.
3. Verify: table `agency_leads` exists, RLS enabled, no public policies.
4. Confirm the `anon` and `authenticated` roles have **no** direct access.

Apply the migration to production Supabase **before** rolling out code that
depends on it (Section 10.7).

---

## 5. Domain + HTTPS

1. Vercel → Project → **Settings → Domains**.
2. Add your domain (e.g., `rdxrevenue.com`).
3. Use Vercel's DNS / nameservers (automatic).
4. Vercel provisions HTTPS automatically.
5. Update `NEXT_PUBLIC_SITE_URL` to `https://yourdomain.com`.
6. Re-deploy.

---

## 6. Production smoke tests

After deploy, verify:

- [ ] `/` loads (homepage with all sections)
- [ ] `/services`, `/about`, `/contact`, `/growth-audit` load (no 404)
- [ ] `/privacy-policy`, `/terms` load (with legal banner)
- [ ] `/sitemap.xml` returns valid XML
- [ ] `/robots.txt` returns expected rules
- [ ] `/manifest.webmanifest` serves
- [ ] Mobile nav opens/closes
- [ ] Diagnostic completes all 3 steps
- [ ] Contact form submits with loading/error/success states

### Real lead submission test

1. Submit the diagnostic form with a test email.
2. Confirm **success** response.
3. Check Supabase → **Table Editor** → `agency_leads` for the row.
4. Confirm email notification arrives (if Resend configured).

---

## 7. Rollback

Vercel keeps a deploy history (Project → **Deployments**). To roll back:

1. Select a previous successful deployment.
2. Click **Promote to Production**.

To roll back a database mistake:

1. Use Supabase → **SQL Editor** to revert or fix the migration.

---

## 8. Troubleshooting (Section 19)

| Symptom | Cause | Fix |
|---------|-------|-----|
| Lead form 500 | Missing Supabase env | Check `SUPABASE_SERVICE_ROLE_KEY`, URL, RLS |
| No notification email | Missing email keys | Verify `RESEND_API_KEY`, `FROM`, `NOTIFY_TO` |
| Calendar not showing | Missing `CALENDAR_URL` | Fallback to contact form |
| Diagnostic stuck | Client validation bug | Check DIAG state logic |
| 404 on link | Route missing | Verify nav targets exist |

---

## 9. Post-launch verification (Definition of Done — Section 20)

- [ ] All routes accessible
- [ ] Real form submission persists
- [ ] No fake metrics/testimonials published
- [ ] Secrets not exposed in client bundle
- [ ] Production build succeeds (`npm run build` exits 0)
