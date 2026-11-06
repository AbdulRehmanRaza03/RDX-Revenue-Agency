import Link from "next/link";
import { Instagram, Linkedin, Twitter } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { Logo } from "./Logo";

/**
 * Footer — organized Company / Services / Legal / Connect structure.
 */
export function Footer() {
  return (
    <footer className="border-t border-border-light bg-surface-light dark:border-border-dark dark:bg-primary-dark">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        {/* Brand bio */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5 font-display font-bold tracking-tight text-foreground">
            <Logo className="h-9" />
            {siteConfig.brandName}
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-foreground/70">
            {siteConfig.brandFullForm} — {siteConfig.tagline} B2B lead
            generation and prospect research for technology and software
            businesses.
          </p>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-sm font-semibold text-foreground">Company</h3>
          <ul className="mt-3 flex flex-col gap-2">
            <li>
              <Link href="/about" className="text-sm text-foreground/70 hover:text-foreground">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/founder" className="text-sm text-foreground/70 hover:text-foreground">
                Our Founder
              </Link>
            </li>
            <li>
              <Link href="/team" className="text-sm text-foreground/70 hover:text-foreground">
                Our Team
              </Link>
            </li>
            <li>
              <Link href="/why-rdx" className="text-sm text-foreground/70 hover:text-foreground">
                Why RDX
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="text-sm text-foreground/70 hover:text-foreground">
                Pricing
              </Link>
            </li>
            <li>
              <Link href="/case-studies" className="text-sm text-foreground/70 hover:text-foreground">
                Case Studies
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-sm text-foreground/70 hover:text-foreground">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-sm font-semibold text-foreground">Legal</h3>
          <ul className="mt-3 flex flex-col gap-2">
            <li>
              <Link href="/privacy-policy" className="text-sm text-foreground/70 hover:text-foreground">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-sm text-foreground/70 hover:text-foreground">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link href="/cookie-policy" className="text-sm text-foreground/70 hover:text-foreground">
                Cookie Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h3 className="text-sm font-semibold text-foreground">Connect</h3>
          <ul className="mt-3 flex flex-col gap-2">
            <li>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" /> Instagram
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground"
              >
                <Twitter className="h-4 w-4" aria-hidden="true" /> X (Twitter)
              </a>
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
