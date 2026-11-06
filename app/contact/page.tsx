import type { Metadata } from "next";
import { Mail, Instagram, Linkedin } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Calendar, CalendarNote } from "@/components/contact/Calendar";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact RDX Revenue Agency for B2B lead generation and prospect research. Email us or send a message — we respond with a genuine conversation.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="max-w-3xl">
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Contact us
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            Book a discovery call or send us a message. We will review your
            details and respond with a genuine, qualified conversation — not an
            automated pitch.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Contact details + discovery call */}
          <div className="flex flex-col gap-6">
            {/* Email + social */}
            <div className="rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
              <h2 className="font-display text-lg font-semibold text-foreground">
                Get in touch
              </h2>

              {/* Email */}
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="mt-4 flex items-center gap-3 text-foreground/80 hover:text-foreground"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                  <Mail className="h-5 w-5 text-accent" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium">{siteConfig.contactEmail}</span>
              </a>

              {/* Social links */}
              <div className="mt-4 flex gap-3">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="RDX Revenue Agency on Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-light text-foreground/70 transition-colors hover:border-accent hover:text-foreground dark:border-border-dark"
                >
                  <Instagram className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="RDX Revenue Agency on LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-light text-foreground/70 transition-colors hover:border-accent hover:text-foreground dark:border-border-dark"
                >
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Discovery call (optional feature) */}
            <div className="rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
              <h2 className="font-display text-lg font-semibold text-foreground">
                Book a discovery call
              </h2>
              <Calendar />
              <CalendarNote />
            </div>
          </div>

          {/* Contact form (core feature) */}
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
