# RDX Revenue Agency — Form Setup (Web3Forms)

This document explains, step by step, how to set up the lead capture pipeline so
every contact-form submission is delivered to your inbox by email.

> The website already contains all the code. You only need to: (1) create a free
> Web3Forms account and access key, (2) set one environment variable, and (3)
> redeploy. Nothing else needs to change in the code.

---

## How it works

The contact/opt-out/diagnostic forms submit **directly from the browser** to
`https://api.web3forms.com/submit` (Web3Forms' free plan requires client-side
submission). Web3Forms then emails the lead to the address you configure on its
dashboard.

The Web3Forms access key is **public** (safe in the browser) — spam protection
comes from Web3Forms' honeypot and its domain allowlist, not key secrecy.

There is **no** database and **no** Supabase dependency. If Web3Forms is not yet
configured, the form shows a friendly error with a `mailto:` fallback so no lead
is silently lost.

---

## Part A — Create a Web3Forms access key

1. Go to [web3forms.com](https://web3forms.com) and create a free account.
2. Create a new form (any name, e.g. "RDX Lead Form").
3. In the form's settings, set the **recipient email** to the address where you
   want leads to arrive (e.g. `info@rdxrevenue.agency`).
4. Copy the **Access Key** (looks like a long random string).

> The access key maps to a single recipient email. If you later want leads to go
> to a different address, change it in the Web3Forms dashboard — no code change
> needed.

---

## Part B — Set the environment variable

### Local development (`.env.local`, already git-ignored)

```
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_access_key_here
```

### Production (Vercel)

1. Vercel → your project → **Settings → Environment Variables**.
2. Add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` = your access key.
3. Redeploy the project (environment variables require a new deployment to take
   effect).

> Because this is a `NEXT_PUBLIC_*` variable, it is inlined at build time. If you
> change it, you must redeploy for the new value to take effect.

---

## Part C — Domain / email configuration

The domain and role-based emails live in `lib/siteConfig.ts`:

- Default inbox: `info@rdxrevenue.agency`
- All role emails are defined under `siteConfig.emails`.

If you change the domain, update `NEXT_PUBLIC_SITE_URL` (or the fallback in
`lib/siteConfig.ts`) to match.

---

## Part D — How to test

1. `npm run dev`, open `/contact`.
2. Submit the form with valid name + email + a selected package.
3. Expect: success message, and the lead email appears in your Web3Forms
   recipient inbox.

### Test checklist

- [ ] Valid submission → success message + email received.
- [ ] Invalid email → inline validation error (no submit).
- [ ] Empty required field (name/email) → browser blocks submission.
- [ ] Honeypot filled → silently ignored (no lead created).
- [ ] Consent unchecked → browser blocks submission.
- [ ] Offline / blocked network → error state + "Email us directly" mailto link.
- [ ] Duplicate / rapid resubmit → 30s client-side rate-limit message.
- [ ] Special characters / emoji / Urdu text → delivered correctly.
