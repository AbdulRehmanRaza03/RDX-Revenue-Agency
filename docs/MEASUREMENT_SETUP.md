# Measurement & Verification Setup (manual tasks)

These steps require access to external accounts and cannot be done from the
codebase alone.

## 1. Google Search Console

1. Go to https://search.google.com/search-console and add a **Domain property**
   (recommended) for `rdxrevenue.agency`.
   - Domain property requires DNS verification (add the TXT record Vercel/your
     DNS provider gives you).
2. If you prefer the URL-prefix property, add the verification `<meta>` tag to
   `app/layout.tsx` inside `<head>` (temporarily; the code uses Next metadata,
   so add it via the `metadataBase`/`other` or a manual `<meta>` in `layout`).
3. Submit the sitemap at `https://rdxrevenue.agency/sitemap.xml`.
4. Wait for indexing; monitor Coverage + Core Web Vitals.

## 2. Bing Webmaster Tools

1. https://www.bing.com/webmasters — add the site (import from GSC if available).
2. Submit the same sitemap.

## 3. Google Business Profile

1. Create a Google Business Profile for "RDX Revenue Agency" (service-area
   business is fine for a remote agency).
2. Consistent NAP: brand name, `info@rdxrevenue.agency`, website URL.

## 4. Analytics (GA4) — code side is ready, activation is manual

The codebase does not currently load GA4. To add it **behind cookie consent**:

1. Create a GA4 property and copy the Measurement ID (`G-XXXXXXXXXX`).
2. Add it as a public env var `NEXT_PUBLIC_GA_MEASUREMENT_ID` in Vercel.
3. Load the gtag snippet only after the visitor grants consent (the site has no
   consent banner yet — add one, or defer analytics until a consent manager is
   in place). Do NOT fire GA4 before consent for EU/UK visitors.

## 5. Directory / review listings

- Clutch, GoodFirms, G2, Crunchbase, DesignRush, UpCity, Agency Spotter.
- Use identical name + website + social URLs everywhere for consistency.

## 6. Vercel production env + deploy

- Set `NEXT_PUBLIC_SITE_URL` = `https://rdxrevenue.agency` (NOT the `.vercel.app`
  preview URL).
- Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` = your Web3Forms key.
- Redeploy; then confirm the live canonical/og:url/og:image now point at the
  real domain.
