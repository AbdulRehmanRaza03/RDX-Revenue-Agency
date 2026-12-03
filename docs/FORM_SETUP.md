# RDX Revenue Agency — Form Setup (Google Sheets + Apps Script)

This document explains, step by step, how to set up the reliable lead pipeline so
that every contact-form submission reaches your inbox via email and is also
stored in a Google Sheet.

> The website already contains all the code. You only need to: (1) create the
> Google Sheet, (2) create the Apps Script, (3) deploy it, and (4) set two
> environment variables. Nothing else needs to change in the code.

---

## Part A — Create the Google Sheet

1. Go to [sheets.new](https://sheets.new) (creates a new Google Spreadsheet).
2. Rename the spreadsheet to `RDX Leads` (this name is referenced in the script).
3. Rename the first tab (bottom-left) to `Leads`.
   - If you prefer a different name, update `SHEET_NAME` in `Code.gs` to match.
4. Leave the spreadsheet open (the script will fill in the header row on first use).

---

## Part B — Create the Apps Script

1. In the spreadsheet, open the menu **Extensions → Apps Script**.
2. This opens a new Apps Script project in a browser tab.
3. Delete any default code (`function myFunction() { }`), then paste the full
   contents of `docs/google-apps-script/Code.gs`.
4. In the **CONFIG** block at the top, set:
   - `RECIPIENT_EMAIL` → `rdxrevenueagency@gmail.com` (or your official inbox).
   - `SPREADSHEET_NAME` → must match step A2 (e.g. `RDX Leads`).
   - `SHEET_NAME` → must match step A3 (e.g. `Leads`).
   - `SHARED_TOKEN` → a long random string (e.g. generate one). **Remember this value** — you will use it in the environment variable.
   - `SEND_AUTO_REPLY` → `true` or `false` (default true; sends a short confirmation to the lead).
5. Save the script (Ctrl/Cmd + S).

---

## Part C — Authorize & Deploy the Script

1. Click **Run** → run `doGet` once. Google will ask you to review permissions.
2. Authorize the script with your Google account (allow "See, edit, create, and
   delete your spreadsheets" and "Send email on your behalf"). You may see a
   warning because it is an unverified app; click "Advanced" → "Go to (project)".
3. Once authorized, click **Deploy → New deployment**.
4. Click the gear icon and choose **Web app**.
5. Set:
   - **Description:** `RDX lead handler`
   - **Execute as:** `Me` (important)
   - **Who has access:** `Anyone`
6. Click **Deploy**, then **Authorize access** again if prompted.
7. Copy the **Web app URL** (looks like
   `https://script.google.com/macros/s/XXXX/exec`). **Save this URL.**

> The script answers as JSON. A `GET` (open the URL in a browser) returns
> `{"ok":true,"message":"RDX lead endpoint"}` — a good smoke test that it works.

---

## Part D — Set environment variables

### Local development (`.env.local`, already git-ignored)

```
APPS_SCRIPT_URL=https://script.google.com/macros/s/XXXX/exec
APPS_SCRIPT_TOKEN=YOUR_SHARED_TOKEN
```

### Production (Vercel)

1. Vercel → your project → **Settings → Environment Variables**.
2. Add:
   - `APPS_SCRIPT_URL` = the Web app URL.
   - `APPS_SCRIPT_TOKEN` = the same `SHARED_TOKEN` as in `Code.gs`.
3. Redeploy the project (environment variables require a new deployment to take effect).

---

## Part E — Updating / redeploying the script later

- If you edit `Code.gs`, click **Deploy → Manage deployments**, find your Web
  app, click the pencil (edit) icon → **Version: New version** → **Deploy**.
- The **Web app URL stays the same**, so you do not need to change
  `APPS_SCRIPT_URL`.

---

## Part F — How to test

### Local test
1. `npm run dev`, open `/contact`.
2. Submit the form with a valid name + email + a selected package.
3. Expect: a success message; check your inbox for the lead email; check the
   Google Sheet for a new row.

### Production test
Same steps on the deployed URL, then check inbox + sheet.

### Test checklist
- [ ] Valid submission → success + email + sheet row.
- [ ] Invalid email → validation error (no submit).
- [ ] Empty required field (name/email) → browser blocks submission.
- [ ] Honeypot filled → silently ignored (no lead created).
- [ ] Consent unchecked → browser blocks submission.
- [ ] Offline / blocked network → error message + "Email us directly" mailto link.
- [ ] Duplicate email within a few minutes → duplicate/rate message.
- [ ] Very long message → truncated to 2000 chars (no error).
- [ ] Special characters / emoji / Urdu text → stored correctly.
- [ ] Cell starting with `=`, `+`, `-`, `@` → prefixed with apostrophe (no formula execution).

---

## Notes / Risks

- **Apps Script email quota:** a free Google account has daily email limits
  (typically ~100 recipients/day for consumers). If you expect high volumes,
  consider a Google Workspace account.
- **Token in static hosting:** the shared token is added by the server-side
  `/api/leads` route, so it is NOT exposed in the browser when the site runs on
  Vercel (which supports API routes). This is a real server-side secret.
- **Supabase:** still kept as a non-blocking secondary store. If your Supabase
  project is paused or misconfigured, submissions still reach you via Apps
  Script email + Sheet. You may restore/remove Supabase independently.
