# RDX Revenue Agency — Real Content To-Do

This document lists exactly which real data and image files the owner must supply
before the corresponding sections render publicly. Every proof item is gated
behind an `approved` flag (plus a consent flag where relevant). While a section
has no approved entries, it hides itself entirely — no empty boxes or "coming
soon" clutter.

---

## 1. Testimonials

**File:** `lib/social-proof.ts` → `testimonials` array

For each testimonial you add, provide:

| Field           | Value required                                                            |
| --------------- | ------------------------------------------------------------------------- |
| `quote`         | The exact quote, in the customer's own words.                             |
| `name`          | The person's real name.                                                   |
| `role`          | Their real job title.                                                     |
| `company`       | The real company name.                                                    |
| `avatar`        | A file path (e.g. `/images/testimonials/name.webp`) or `null`.            |
| `avatarInitials`| The person's initials (shown when there is no photo).                     |
| `writtenConsent`| `true` only after you receive written consent to publish the quote.       |
| `approved`      | `true` only when the entry is final and ready to go live.                 |

It is **never** acceptable to invent a name, company, role, or quote.

---

## 2. Case studies

**File:** `lib/social-proof.ts` → `caseStudies` array

For each case study you add, provide:

| Field            | Value required                                                             |
| ---------------- | -------------------------------------------------------------------------- |
| `slug`           | URL-safe identifier (e.g. `saas-pilot-2026`).                              |
| `title`          | A title that does not invent results.                                      |
| `industry`       | The client's industry.                                                     |
| `summary`        | Short plain-language summary.                                              |
| `challenge`      | The actual problem.                                                        |
| `approach`       | What RDX actually did.                                                     |
| `result`         | The real, non-fabricated outcome.                                          |
| `deliverables`   | Concrete deliverables actually produced.                                   |
| `metrics`        | Real figures only (value + label). No invented percentages or counts.       |
| `date`           | When the work happened.                                                    |
| `image`          | File path or `null`.                                                       |
| `nameUseConsent` | `true` only after the client consents to anonymized use of their details.  |
| `approved`       | `true` only when final.                                                    |

---

## 3. Stats strip

**File:** `lib/social-proof.ts` → `stats` array

Each stat requires `value`, `label`, `suffix?`, and an `asOf` month/year, plus
`approved: true`. No stat may be published without a real, verifiable figure and
an "as of" label.

---

## 4. Team photos

**Folder:** `public/images/team/`

The team member cards currently use a monogram/initials badge. To add real photos,
drop files here and set each member's `photoUrl` in `lib/social-proof.ts`:

| Member              | Expected file                          |
| ------------------- | -------------------------------------- |
| Taha Asif           | `public/images/team/taha-asif.webp`    |
| Abdul Rehman Raza   | `public/images/team/abdul-rehman-raza.webp` |
| Danish Akram        | `public/images/team/danish-akram.webp` |
| Faizan Ali          | `public/images/team/faizan-ali.webp`   |
| Alia Amir           | `public/images/team/alia-amir.webp`    |
| Ayesha Sikandar     | `public/images/team/ayesha-sikandar.webp` |
| Bisma Asif          | `public/images/team/bisma-asif.webp`   |

Preferred format: WebP or AVIF, square-ish, ideally 400×400px+. Do not invent
photos or use unrelated stock headshots as if they were real team members.

---

## 5. Blog accuracy

**File:** `lib/blog.ts`

The blog articles contain industry benchmark numbers presented as general
guidance (e.g. "keep bounce rate below 2%", "warm up 14–21 days"). These are
educational best-practice figures, not RDX results, and can remain. If any
specific figure is intended as an RDX result claim, it must be removed unless it
is real and verifiable.

---

## 6. Images (homepage sections)

**Folder:** `public/images/`

Currently most section imagery hotlinks Unsplash/Pexels URLs. See
`public/images/CREDITS.md` for the source/credit plan. To fully localize and
optimize, download to WebP/AVIF and update `lib/images.ts`:

| Section              | Search query (Pexels/Unsplash)                     | Suggested ratio |
| -------------------- | -------------------------------------------------- | --------------- |
| Hero                 | "b2b sales team meeting"                           | 16:9            |
| Why We Stand For     | "business data analysis dashboard"                 | 4:3             |
| Contact hero         | "professional business collaboration"              | 16:9            |
| Services             | "office team analytics"                            | 4:3             |
| Industries           | "technology office" / "software development"       | 4:3             |
| Blog covers          | topic-specific                                    | 16:9            |

---

## 7. Founder photo

**File:** `public/images/team/abdul-rehman-raza.webp`

The founder card on `/founder` and `/team` currently shows a neutral monogram.
Add a real photo at the path above and set `founder.photoUrl` (or the team
member entry) accordingly.

---

## Rules recap

- Never invent statistics, client names, testimonials, case-study results,
  awards, certifications, or bios.
- A section with zero `approved` entries renders nothing.
- Missing photos use the existing neutral monogram/placeholder — never a fake face.
