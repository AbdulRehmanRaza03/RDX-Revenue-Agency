# Admin dashboard

Private dashboard at `/admin` for the site owner only.

## What it shows

- **Overview** — unique visitors, page views, form submissions, people online now, traffic by day, top pages, countries, referrers, UTM campaigns, devices, browsers, important clicks (booking, email, phone, contact buttons).
- **Visitors** — every visit: time, country/city, device, browser, where they came from, the pages they opened in order, time on page, and whether they submitted a form. Filter by country.
- **Form submissions** — every contact, diagnostic and opt-out form, saved in the database even if the email via Web3Forms fails. Status pipeline (New → Contacted → Qualified → Won/Lost/Spam), private notes, the pages each person viewed before submitting, search, CSV download.
- **Activity log** — sign-ins, failed attempts, form submissions, status changes, exports.
- **Security** — change password, signed-in devices, sign out other devices.

## First-time setup (local)

1. Run `start-local.bat` (it runs `npm install`, then starts the site).
2. Open http://localhost:3000/admin/setup once. This creates the file `data/ADMIN-SETUP-TOKEN.txt` in the project folder. Open it with Notepad and copy the text.
3. Back on the setup page, paste the token, enter your email and a strong password.
4. Scan the QR code with Google Authenticator / Microsoft Authenticator / Authy and type the 6-digit code.
5. From then on sign in at http://localhost:3000/admin/login.

Setup is refused once an admin exists.

## Security

- Two-step sign-in: password (scrypt-hashed) + TOTP code (RFC 6238). Each code works once.
- 5 failed attempts from one IP (or 10 for one email) lock sign-in for 15 minutes.
- Sessions: 12 hours, random token stored hashed, `HttpOnly` + `SameSite=Strict` cookies, `Secure` and `__Host-` prefix in production.
- Password change signs out all other sessions.
- All admin POST routes check the `Origin` header (CSRF).
- `/admin` is `noindex`, blocked in robots.txt, `X-Frame-Options: DENY`, `no-store`.

## Lost phone / reset

Add `ADMIN_ALLOW_RESET=true` to `.env.local`, restart, run `/admin/setup` again with the token from `data/ADMIN-SETUP-TOKEN.txt` (this replaces the admin and signs out every session), then set it back to `false`.

## Privacy

Analytics are cookieless. The raw IP address of website visitors is never stored; a visitor is an anonymous hash of IP + browser + a daily salt, so the same person counts once per day. Country and city come from the host's geo headers (Vercel / Cloudflare) — on localhost they show as "Local". Visitors with Do Not Track enabled are not tracked. Bots are filtered out. Admin sign-in records do store the IP, for security.

Update the privacy policy to mention first-party, cookieless analytics and that form submissions are stored.

## Database

- Local: SQLite file `data/rdx.db`, created automatically (ignored by git). Back it up by copying the file.
- Live site: Vercel does not keep files, so create a free Turso database (https://turso.tech), then set `DATABASE_URL` and `DATABASE_AUTH_TOKEN` in Vercel → Project → Settings → Environment Variables, plus `ADMIN_SETUP_TOKEN` (any long random text) and `ANALYTICS_SALT`. Run setup once on the live site.
