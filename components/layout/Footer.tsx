import Link from "next/link";
import { Instagram, Linkedin, Twitter, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { Logo } from "./Logo";

/**
 * Footer — organized into Brand / Services / Industries / Company / Legal.
 * Enhanced with subtle high-tech gradient backdrop, live system status, and comprehensive navigation.
 */
export function Footer() {
  return (
    <footer className="relative border-t border-border-light bg-surface-light overflow-hidden dark:border-border-dark dark:bg-primary-dark">
      {/* Ambient background glow & grid effect */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.08),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.12),rgba(15,23,42,0))]" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-5">
        {/* Brand Bio & Social */}
        <div className="lg:col-span-2">
          <Link href="/" className="inline-flex items-center gap-3 font-display font-bold tracking-tight text-foreground">
            <Logo className="h-10 w-10 ring-2 ring-accent/30" />
            <div className="flex flex-col">
              <span className="text-base font-bold leading-tight">{siteConfig.brandName}</span>
              <span className="text-[10px] uppercase tracking-wider text-accent font-semibold">Revenue Agency</span>
            </div>
          </Link>

          <p className="mt-4 max-w-sm text-xs leading-relaxed text-foreground/75 sm:text-sm">
            {siteConfig.brandFullForm} — {siteConfig.tagline} Engineered B2B outbound pipeline, prospect research, and verified cold email systems for modern tech companies and service providers.
          </p>

          {/* Trust note */}
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Research-first B2B outbound &amp; cold email</span>
          </div>

          {/* Social Links */}
          <div className="mt-6 flex items-center gap-3">
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-light bg-background text-foreground/75 transition-colors hover:border-accent hover:text-accent dark:border-border-dark dark:bg-surface-dark"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter profile"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-light bg-background text-foreground/75 transition-colors hover:border-accent hover:text-accent dark:border-border-dark dark:bg-surface-dark"
            >
              <Twitter className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram profile"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-light bg-background text-foreground/75 transition-colors hover:border-accent hover:text-accent dark:border-border-dark dark:bg-surface-dark"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-display text-sm font-bold text-foreground">Services</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {siteConfig.services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-xs text-foreground/70 transition-colors hover:text-accent"
                >
                  {service.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/services"
                className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline mt-1"
              >
                All 6 Capabilities →
              </Link>
            </li>
          </ul>
        </div>

        {/* Industries */}
        <div>
          <h3 className="font-display text-sm font-bold text-foreground">Industries</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            <li>
              <Link href="/industries/saas-companies" className="text-xs text-foreground/70 transition-colors hover:text-accent">
                SaaS Companies
              </Link>
            </li>
            <li>
              <Link href="/industries/it-services" className="text-xs text-foreground/70 transition-colors hover:text-accent">
                IT &amp; Software Services
              </Link>
            </li>
            <li>
              <Link href="/industries/software-development-agencies" className="text-xs text-foreground/70 transition-colors hover:text-accent">
                Dev Agencies
              </Link>
            </li>
            <li>
              <Link href="/industries/technology-companies" className="text-xs text-foreground/70 transition-colors hover:text-accent">
                Tech Companies
              </Link>
            </li>
            <li>
              <Link href="/industries/b2b-service-providers" className="text-xs text-foreground/70 transition-colors hover:text-accent">
                B2B Service Providers
              </Link>
            </li>
            <li>
              <Link href="/industries" className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline mt-1">
                View All Industries →
              </Link>
            </li>
          </ul>
        </div>

        {/* Company & Social Proof */}
        <div>
          <h3 className="font-display text-sm font-bold text-foreground">Company &amp; Proof</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            <li>
              <Link href="/about" className="text-xs text-foreground/70 transition-colors hover:text-accent">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/testimonials" className="text-xs font-semibold text-accent transition-colors hover:underline">
                Client Testimonials ★★★★★
              </Link>
            </li>
            <li>
              <Link href="/founder" className="text-xs text-foreground/70 transition-colors hover:text-accent">
                Founder Story
              </Link>
            </li>
            <li>
              <Link href="/team" className="text-xs text-foreground/70 transition-colors hover:text-accent">
                Our Specialists Team
              </Link>
            </li>
            <li>
              <Link href="/why-rdx" className="text-xs text-foreground/70 transition-colors hover:text-accent">
                Why RDX (Comparison)
              </Link>
            </li>
            <li>
              <Link href="/case-studies" className="text-xs text-foreground/70 transition-colors hover:text-accent">
                Case Studies
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="text-xs text-foreground/70 transition-colors hover:text-accent">
                Pricing &amp; 30-Day Pilot
              </Link>
            </li>
            <li>
              <Link href="/blog" className="text-xs text-foreground/70 transition-colors hover:text-accent">
                Insights Blog ({siteConfig.brandName} Guides)
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Legal & Copyright Subfooter */}
      <div className="border-t border-border-light py-6 dark:border-border-dark">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 text-xs text-foreground/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <p>
              © {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.
            </p>
            <span className="hidden sm:inline">·</span>
            <a href={`mailto:${siteConfig.emails.hello}`} className="transition-colors hover:text-accent">
              {siteConfig.emails.hello}
            </a>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <Link href="/privacy-policy" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-foreground transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/cookie-policy" className="hover:text-foreground transition-colors">
              Cookie Policy
            </Link>
            <Link href="/acceptable-use-and-anti-spam" className="hover:text-foreground transition-colors">
              Anti-Spam Policy
            </Link>
            <Link href="/opt-out" className="hover:text-foreground transition-colors">
              Opt-Out
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
