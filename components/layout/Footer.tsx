import Link from "next/link";
import { Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { caseStudies, testimonials } from "@/lib/social-proof";
import { getAddressLines, getPhones } from "@/lib/contact-info";
import { Logo } from "./Logo";

const industries = [
  { label: "SaaS companies", href: "/industries/saas-companies" },
  { label: "IT & software services", href: "/industries/it-services" },
  { label: "Software development agencies", href: "/industries/software-development-agencies" },
  { label: "Technology companies", href: "/industries/technology-companies" },
  { label: "B2B service providers", href: "/industries/b2b-service-providers" },
  { label: "Outbound for US companies", href: "/usa" },
  { label: "Outbound for UK companies", href: "/uk" },
];

/**
 * Footer: brand + contact details and four link groups. Phone numbers and the office address appear only once
 * they are filled in in lib/siteConfig.ts. Proof pages are linked only when
 * they hold approved entries.
 */
export function Footer() {
  const hasTestimonials = testimonials.some((t) => t.approved && t.writtenConsent);
  const hasCaseStudies = caseStudies.some((c) => c.approved && c.nameUseConsent);
  const phones = getPhones();
  const address = getAddressLines();

  const company = [
    { label: "About us", href: "/about" },
    { label: "Founder", href: "/founder" },
    { label: "Team", href: "/team" },
    { label: "Why RDX", href: "/why-rdx" },
    { label: "Results", href: "/results" },
    ...(hasCaseStudies ? [{ label: "Case studies", href: "/case-studies" }] : []),
    ...(hasTestimonials ? [{ label: "Testimonials", href: "/testimonials" }] : []),
  ];

  const resources = [
    { label: "Pricing", href: "/pricing" },
    { label: "ROI calculator", href: "/roi-calculator" },
    { label: "Our process", href: "/process" },
    { label: "Growth diagnostic", href: "/growth-audit" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  const socials = [
    { href: siteConfig.social.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: siteConfig.social.twitter, label: "X (Twitter)", Icon: Twitter },
    { href: siteConfig.social.instagram, label: "Instagram", Icon: Instagram },
  ];

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Brand + contact */}
        <div className="lg:col-span-4">
          <Link href="/" aria-label={`${siteConfig.brandName} — home`}>
            <Logo variant="white" />
          </Link>
          <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-white/65">
            We find your decision-makers, start the conversations and put
            qualified meetings on your calendar — for B2B teams selling
            across the USA, UK, UAE and Asia.
          </p>

          <ul className="mt-7 space-y-3.5 text-[15px]">
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <a href={`mailto:${siteConfig.emails.info}`} className="text-white/85 hover:text-white">
                {siteConfig.emails.info}
              </a>
            </li>
            {phones.map((p) => (
              <li key={p.label} className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={p.tel} className="text-white/85 hover:text-white">
                  {p.number}
                </a>
                <span className="text-white/45">{p.label}</span>
              </li>
            ))}
            {address && (
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <address className="not-italic text-white/75">
                  {address.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </address>
              </li>
            )}
          </ul>

          <ul className="mt-7 flex items-center gap-2.5">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${siteConfig.brandName} on ${label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-accent hover:bg-accent hover:text-white"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterColumn title="Services" className="lg:col-span-3">
          {siteConfig.services.map((s) => (
            <FooterLink key={s.slug} href={`/services/${s.slug}`}>
              {s.title}
            </FooterLink>
          ))}
          <FooterLink href="/services/appointment-setting">Appointment Setting</FooterLink>
          <FooterLink href="/services/sdr-outsourcing">SDR Outsourcing</FooterLink>
        </FooterColumn>

        <FooterColumn title="Industries" className="lg:col-span-2">
          {industries.map((i) => (
            <FooterLink key={i.href} href={i.href}>
              {i.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <div className="grid grid-cols-2 gap-12 sm:col-span-1 lg:col-span-3 lg:grid-cols-2 lg:gap-8">
          <FooterColumn title="Company">
            {company.map((c) => (
              <FooterLink key={c.href} href={c.href}>
                {c.label}
              </FooterLink>
            ))}
          </FooterColumn>
          <FooterColumn title="Resources">
            {resources.map((c) => (
              <FooterLink key={c.href} href={c.href}>
                {c.label}
              </FooterLink>
            ))}
          </FooterColumn>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-[14px] text-white/50 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy</Link></li>
            <li><Link href="/terms-and-conditions" className="hover:text-white">Terms</Link></li>
            <li><Link href="/cookie-policy" className="hover:text-white">Cookies</Link></li>
            <li><Link href="/acceptable-use-and-anti-spam" className="hover:text-white">Anti-spam policy</Link></li>
            <li><Link href="/opt-out" className="hover:text-white">Opt out of outreach</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white/45" style={{ fontStretch: "100%" }}>
        {title}
      </h2>
      <ul className="mt-5 flex flex-col gap-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-[15px] text-white/75 transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
