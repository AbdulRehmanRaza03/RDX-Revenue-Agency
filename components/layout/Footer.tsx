import Link from "next/link";
import { Instagram, Linkedin, Twitter } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { Logo } from "./Logo";

/**
 * Footer — organized into Brand / Services / Industries / Company / Legal.
 * Maximizes SEO internal linking equity and smooth user navigation.
 */
export function Footer() {
  return (
    <footer className="border-t border-border-light bg-surface-light dark:border-border-dark dark:bg-primary-dark">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-5">
        {/* Brand Bio & Social */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5 font-display font-bold tracking-tight text-foreground">
            <Logo className="h-9" />
            {siteConfig.brandName}
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-foreground/70">
            {siteConfig.brandFullForm} — {siteConfig.tagline} B2B lead
            generation, prospect research, and outbound acquisition systems for
            technology companies and professional service providers.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-light bg-background text-foreground/70 transition-colors hover:border-accent hover:text-accent dark:border-border-dark dark:bg-surface-dark"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-light bg-background text-foreground/70 transition-colors hover:border-accent hover:text-accent dark:border-border-dark dark:bg-surface-dark"
            >
              <Twitter className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-light bg-background text-foreground/70 transition-colors hover:border-accent hover:text-accent dark:border-border-dark dark:bg-surface-dark"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-sm font-semibold text-foreground">Services</h3>
          <ul className="mt-3 flex flex-col gap-2">
            {siteConfig.services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-sm text-foreground/70 transition-colors hover:text-accent"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Industries */}
        <div>
          <h3 className="text-sm font-semibold text-foreground">Industries</h3>
          <ul className="mt-3 flex flex-col gap-2">
            <li>
              <Link href="/industries/saas-companies" className="text-sm text-foreground/70 transition-colors hover:text-accent">
                SaaS Companies
              </Link>
            </li>
            <li>
              <Link href="/industries/it-services" className="text-sm text-foreground/70 transition-colors hover:text-accent">
                IT &amp; Software
              </Link>
            </li>
            <li>
              <Link href="/industries/software-development-agencies" className="text-sm text-foreground/70 transition-colors hover:text-accent">
                Dev Agencies
              </Link>
            </li>
            <li>
              <Link href="/industries/technology-companies" className="text-sm text-foreground/70 transition-colors hover:text-accent">
                Tech Companies
              </Link>
            </li>
            <li>
              <Link href="/industries/b2b-service-providers" className="text-sm text-foreground/70 transition-colors hover:text-accent">
                B2B Services
              </Link>
            </li>
            <li>
              <Link href="/industries" className="text-xs font-semibold text-accent hover:underline">
                View all industries →
              </Link>
            </li>
          </ul>
        </div>

        {/* Company & Legal */}
        <div>
          <h3 className="text-sm font-semibold text-foreground">Company</h3>
          <ul className="mt-3 flex flex-col gap-2">
            <li>
              <Link href="/about" className="text-sm text-foreground/70 transition-colors hover:text-accent">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/founder" className="text-sm text-foreground/70 transition-colors hover:text-accent">
                Our Founder
              </Link>
            </li>
            <li>
              <Link href="/team" className="text-sm text-foreground/70 transition-colors hover:text-accent">
                Our Team
              </Link>
            </li>
            <li>
              <Link href="/why-rdx" className="text-sm text-foreground/70 transition-colors hover:text-accent">
                Why RDX
              </Link>
            </li>
            <li>
              <Link href="/case-studies" className="text-sm text-foreground/70 transition-colors hover:text-accent">
                Case Studies
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="text-sm text-foreground/70 transition-colors hover:text-accent">
                Pricing
              </Link>
            </li>
            <li>
              <Link href="/blog" className="text-sm text-foreground/70 transition-colors hover:text-accent">
                Insights Blog
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="text-xs text-foreground/50 transition-colors hover:text-foreground">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-xs text-foreground/50 transition-colors hover:text-foreground">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border-light py-6 dark:border-border-dark">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 text-xs text-foreground/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.brandName}. All rights
            reserved.
          </p>
          <p>{siteConfig.contactEmail}</p>
        </div>
      </div>
    </footer>
  );
}
