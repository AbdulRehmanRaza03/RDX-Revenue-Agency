import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { Logo } from "./Logo";

/**
 * Footer (Section 7.2).
 * Brand bio + tagline, services link, quick links, and legal links.
 */
export function Footer() {
  return (
    <footer className="border-t border-border-light bg-surface-light dark:border-border-dark dark:bg-primary-dark">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        {/* Brand bio */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 font-display font-bold tracking-tight text-foreground">
            <Logo className="h-9" />
            {siteConfig.brandName}
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-foreground/70">
            {siteConfig.brandFullForm} — {siteConfig.tagline} We help B2B teams
            build a predictable outbound pipeline with research-backed,
            personalized outreach and honest reporting.
          </p>
        </div>

        {/* Core services */}
        <div>
          <h3 className="text-sm font-semibold text-foreground">Services</h3>
          <ul className="mt-3 flex flex-col gap-2">
            {siteConfig.services.slice(0, 5).map((s) => (
              <li key={s.title}>
                <Link
                  href={`/services/${s.slug}`}
                  className="text-sm text-foreground/70 hover:text-foreground"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick + legal links */}
        <div>
          <h3 className="text-sm font-semibold text-foreground">Quick Links</h3>
          <ul className="mt-3 flex flex-col gap-2">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-foreground/70 hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/founder"
                className="text-sm text-foreground/70 hover:text-foreground"
              >
                Our Founder
              </Link>
            </li>
          </ul>
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-foreground">Legal</h3>
            <ul className="mt-3 flex flex-col gap-2">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-sm text-foreground/70 hover:text-foreground"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-foreground/70 hover:text-foreground"
                >
                  Terms
                </Link>
              </li>
              <li>
                <Link
                  href="/cookie-policy"
                  className="text-sm text-foreground/70 hover:text-foreground"
                >
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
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
