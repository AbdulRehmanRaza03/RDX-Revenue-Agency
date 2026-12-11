# RDX Revenue Agency — Website

The official marketing website for **RDX Revenue Agency** (Revenue Data eXecution), a B2B lead generation and prospect research agency. The site presents the agency's services, pricing, process, team, and thought-leadership content — built to look and feel like a trustworthy, premium B2B agency.

- **Live domain:** https://rdxrevenue.agency
- **Primary contact:** info@rdxrevenue.agency

---

## Tech Stack

| Layer        | Technology                                             |
| ------------ | ------------------------------------------------------ |
| Framework    | [Next.js](https://nextjs.org) 16 (App Router, Turbopack) |
| Language     | TypeScript                                             |
| Styling      | Tailwind CSS v4                                         |
| UI           | `lucide-react` icons, Framer Motion (subtle reveal animations) |
| Forms        | [Web3Forms](https://web3forms.com) (free email delivery) |
| Validation   | `zod` + `react-hook-form` (where used)                  |
| Testing      | Vitest + Testing Library                                 |
| Packaging    | npm                                                     |
| Hosting      | Vercel                                                  |

---

## Getting Started

### Prerequisites

- Node.js 18+ (Node 20+ recommended)
- npm

### Install

```bash
npm install
```

### Environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env.local
```

Required for forms to deliver leads:

| Variable                          | Description                                                                 |
| --------------------------------- | --------------------------------------------------------------------------- |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Web3Forms access key (public). Lead emails go to the address in the Web3Forms dashboard. |
| `NEXT_PUBLIC_SITE_URL`            | Canonical site URL (e.g. `https://rdxrevenue.agency`).                      |
| `CALENDAR_URL`                    | Optional Cal.com / Calendly booking URL.                                    |

> See `docs/FORM_SETUP.md` for the full step-by-step form setup guide.

### Run locally

```bash
npm run dev
```

Open http://localhost:3000.

---

## Available Scripts

| Command             | Description                          |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Start the development server         |
| `npm run build`     | Create a production build            |
| `npm run start`     | Serve the production build           |
| `npm run lint`      | Run ESLint                           |
| `npm run typecheck` | Run TypeScript type checking         |
| `npm run test`      | Run the test suite (Vitest)          |

---

## Project Structure

```
app/                     Next.js App Router pages (routes)
├── api/                 Server API routes
├── about/ contact/ pricing/ services/ blog/ team/ industries/ ...   Public pages
└── privacy-policy/ terms-and-conditions/ cookie-policy/ ...         Legal pages
components/              Reusable UI components
├── home/                Homepage sections
├── layout/              Navbar, Footer, Logo, etc.
├── contact/             Contact, opt-out forms
└── ui/                  Base primitives (Button, Input, etc.)
lib/                     Data & business logic (single source of truth)
├── siteConfig.ts        Brand, contact, services, navigation
├── content.ts           Homepage content (process, metrics, FAQs)
├── social-proof.ts      Team, testimonials, case studies (approval-gated)
├── founder.ts           Founder profile & portfolio
├── blog.ts / industries.ts   Content data
└── lead-submit.ts       Form submission utility
public/                  Static assets (logo, images)
docs/                    Setup & audit documentation
```

---

## Key Architecture Notes

- **Single source of truth:** business facts (brand, emails, services, socials) live in `lib/siteConfig.ts`; legal facts in `lib/legal.ts`.
- **Honest content policy:** no invented statistics, client names, testimonials, or metrics. Proof content (testimonials, case studies, stats) is gated behind `approved` + consent flags and hidden when empty.
- **Forms:** all lead/opt-out/diagnostic forms submit directly to Web3Forms (client-side) via `lib/lead-submit.ts`, with a honeypot, rate limiting, and a `mailto:` fallback so leads are never lost.
- **Legal pages:** Privacy Policy, Terms & Conditions, Cookie Policy, Acceptable Use & Anti-Spam, and Opt-Out share a common `LegalPage` layout component.

---

## Deployment

This project is deployed on Vercel. To deploy:

1. Push to the `main` branch (Vercel auto-deploys on push).
2. In Vercel → **Settings → Environment Variables**, set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (and optionally `NEXT_PUBLIC_SITE_URL` and `CALENDAR_URL`).
3. Redeploy.

For detailed deployment guidance, see `DEPLOYMENT.md` (at the project root) and `docs/FORM_SETUP.md`.
