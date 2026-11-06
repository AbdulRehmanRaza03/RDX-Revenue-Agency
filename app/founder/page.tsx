import type { Metadata } from "next";
import { Linkedin, Twitter, Instagram, ExternalLink } from "lucide-react";
import { founder, projects } from "@/lib/founder";
import { siteConfig } from "@/lib/siteConfig";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";

export const metadata: Metadata = {
  title: "Founder — Abdul Rehman Raza",
  description:
    "Meet Abdul Rehman Raza, founder of RDX Revenue Agency. A software and AI enthusiast building B2B lead generation, prospect research, and automation products.",
  alternates: { canonical: "/founder" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: founder.name,
  jobTitle: founder.role,
  description: founder.positioning,
  email: founder.email,
  sameAs: [founder.social.linkedin, founder.social.twitter],
  worksFor: {
    "@type": "Organization",
    name: siteConfig.brandName,
  },
};

export default function FounderPage() {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        <Reveal>
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {founder.name}
          </h1>
          <p className="mt-2 text-lg font-medium text-accent">
            {founder.positioning}
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-6 flex flex-col gap-4 text-base leading-relaxed text-foreground/80">
            {founder.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-6 flex gap-3">
            <a
              href={founder.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
            </a>
            <a
              href={founder.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover"
            >
              <Twitter className="h-4 w-4" aria-hidden="true" /> X
            </a>
            <a
              href={founder.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" /> Instagram
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <h2 className="mt-12 font-display text-2xl font-bold text-foreground">
            Projects & experience
          </h2>
          <div className="mt-6 flex flex-col gap-4">
            {projects.map((project) => (
              <div
                key={project.name}
                className="rounded-xl border border-border-light bg-surface-light p-5 dark:border-border-dark dark:bg-surface-dark"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-base font-semibold text-foreground">
                    {project.name}
                  </h3>
                  <span className="shrink-0 rounded-full border border-border-light px-2 py-0.5 text-xs text-foreground/60 dark:border-border-dark">
                    {project.status === "live"
                      ? "Live"
                      : project.status === "in-development"
                        ? "In development"
                        : "Past"}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {project.description}
                </p>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm text-accent hover:text-accent-hover"
                  >
                    Visit <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-12"><CtaButtons align="left" /></div>
        </Reveal>
      </div>
    </div>
  );
}
