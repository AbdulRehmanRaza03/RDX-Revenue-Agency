import type { Metadata } from "next";
import Image from "next/image";
import { Github, Linkedin, ExternalLink } from "lucide-react";
import { founder, projects, journey, skills, rdxResponsibilities } from "@/lib/founder";
import { siteConfig } from "@/lib/siteConfig";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";

export const metadata: Metadata = {
  title: "Abdul Rehman Raza | Founder of RDX Revenue Agency",
  description:
    "Meet Abdul Rehman Raza, Founder of RDX Revenue Agency. Explore his experience in B2B lead generation, software development, AI automation and entrepreneurship.",
  alternates: { canonical: "/founder" },
  openGraph: {
    title: "Abdul Rehman Raza | Founder of RDX Revenue Agency",
    description:
      "Meet Abdul Rehman Raza, Founder of RDX Revenue Agency. Explore his experience in B2B lead generation, software development, AI automation and entrepreneurship.",
    type: "profile",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteConfig.siteUrl}/founder/#person`,
  name: founder.name,
  url: `${siteConfig.siteUrl}/founder`,
  jobTitle: founder.title,
  description: founder.headline,
  knowsAbout: founder.expertise,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Superior University Lahore",
  },
  worksFor: {
    "@id": `${siteConfig.siteUrl}/#organization`,
  },
  sameAs: [
    founder.social.github,
    founder.social.portfolio,
    founder.social.linkedin,
    founder.social.instagram,
  ],
};

export default function FounderPage() {
  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      {/* ===== Section 01 — Founder Introduction ===== */}
      <section className="border-b border-border-light bg-surface-light dark:border-border-dark dark:bg-surface-dark">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <Reveal>
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              {/* Founder photograph */}
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-2 border-accent/40 bg-accent/10 shadow-md ring-2 ring-accent/10">
                <Image
                  src={founder.photoUrl}
                  alt={`${founder.name}, ${founder.title} at ${siteConfig.brandName}`}
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="112px"
                />
              </div>
              <div>
                <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {founder.name}
                </h1>
                <p className="mt-1 text-lg font-medium text-accent">
                  {founder.title}, {siteConfig.brandName}
                </p>
                <p className="mt-2 text-sm text-foreground/70">
                  {founder.positioning}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={founder.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-light px-3 py-1.5 text-sm font-medium text-foreground/80 hover:border-accent hover:text-foreground dark:border-border-dark"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" /> GitHub
                  </a>
                  <a
                    href={founder.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-light px-3 py-1.5 text-sm font-medium text-foreground/80 hover:border-accent hover:text-foreground dark:border-border-dark"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
                  </a>
                  <a
                    href={founder.social.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-light px-3 py-1.5 text-sm font-medium text-foreground/80 hover:border-accent hover:text-foreground dark:border-border-dark"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" /> Portfolio
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== Section 02 — About the Founder ===== */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-foreground">
            About the founder
          </h2>
          <div className="mt-5 flex flex-col gap-4 text-base leading-relaxed text-foreground/80">
            {founder.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 30)}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        {/* ===== Section 03 — Entrepreneurial Journey ===== */}
        <Reveal>
          <h2 className="mt-14 font-display text-2xl font-bold text-foreground">
            The entrepreneurial journey
          </h2>
          <div className="relative mt-6">
            <div
              aria-hidden="true"
              className="absolute left-5 top-2 bottom-2 w-px bg-border-light dark:bg-border-dark"
            />
            <ol className="flex flex-col gap-6">
              {journey.map((step, i) => (
                <li key={step.title} className="relative flex gap-4">
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-surface-light font-mono text-xs font-bold text-accent dark:bg-surface-dark">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/70">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      {/* ===== Section 04 — Software & Product Portfolio ===== */}
      <section className="bg-surface-light py-16 dark:bg-surface-dark">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-foreground">
              Software & product portfolio
            </h2>
          </Reveal>
          <div className="mt-6 flex flex-col gap-5">
            {projects
              .filter((p) => p.published)
              .map((project, i) => (
                <Reveal key={project.name} delay={i * 0.05}>
                  <div className="rounded-xl border border-border-light bg-background p-6 dark:border-border-dark">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-foreground">
                          {project.name}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-accent">
                          {project.tagline}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-border-light px-2.5 py-1 text-xs font-medium text-foreground/60 dark:border-border-dark">
                        {project.statusLabel}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                      {project.description}
                    </p>
                    <div className="mt-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-foreground/50">
                        Key features
                      </p>
                      <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                        {project.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-sm text-foreground/80">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-foreground/50">
                        Technology
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {project.technologies.map((t) => (
                          <span
                            key={t}
                            className="rounded-lg border border-border-light bg-surface-light px-2.5 py-1 text-xs text-foreground/70 dark:border-border-dark dark:bg-surface-dark"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover"
                      >
                        Visit project
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </Reveal>
              ))}
          </div>
        </div>
      </section>

      {/* ===== Section 05 — Technical Expertise ===== */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-foreground">
            Technical expertise
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h3 className="font-display text-sm font-semibold text-foreground">
                  {category}
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-border-light bg-surface-light px-2.5 py-1 text-xs text-foreground/70 dark:border-border-dark dark:bg-surface-dark"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ===== Section 06 — RDX Leadership ===== */}
      <section className="bg-surface-light py-16 dark:bg-surface-dark">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-foreground">
              Leadership at {siteConfig.brandName}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-foreground/70">
              As founder, Abdul leads strategy and operations at RDX Revenue
              Agency — a B2B lead generation agency targeting SaaS, IT and
              software businesses in the United States and United Kingdom.
            </p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {rdxResponsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-foreground/80">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ===== Section 07 — Education ===== */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-foreground">
            Education
          </h2>
          <div className="mt-4 rounded-xl border border-border-light bg-background p-5 dark:border-border-dark">
            <p className="font-display text-base font-semibold text-foreground">
              {founder.education.degree}
            </p>
            <p className="mt-1 text-sm text-foreground/70">
              {founder.education.institution} · {founder.education.department} ·{" "}
              {founder.education.campus}
            </p>
            <p className="mt-1 text-sm text-foreground/60">
              {founder.education.period}
            </p>
          </div>
        </Reveal>

        {/* ===== Section 08 — Business Philosophy & Vision ===== */}
        <Reveal>
          <h2 className="mt-12 font-display text-2xl font-bold text-foreground">
            Business philosophy & vision
          </h2>
          <div className="mt-4 rounded-xl border border-accent/30 bg-accent/5 p-5">
            <p className="text-base leading-relaxed text-foreground/80">
              Sustainable business growth comes from understanding real
              problems, executing structured processes and using technology to
              improve efficiency. At RDX, the approach is built around research
              before outreach, relevance before volume, and structured
              execution instead of random prospecting.
            </p>
            <p className="mt-3 text-base leading-relaxed text-foreground/80">
              The long-term direction is to combine software engineering, data,
              artificial intelligence and entrepreneurship into scalable
              business ventures.
            </p>
          </div>
        </Reveal>

        {/* ===== Section 10 — CTA ===== */}
        <Reveal>
          <div className="mt-14">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Interested in working with {siteConfig.brandName}?
            </h2>
            <div className="mt-4">
              <CtaButtons align="left" />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
