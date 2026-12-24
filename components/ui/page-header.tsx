import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/siteConfig";

interface Crumb {
  label: string;
  href?: string;
}

/**
 * Shared header for inner pages: breadcrumb, wide display headline, lead,
 * optional actions. Light ground with the measurement grid; the brand slash
 * sits at the right edge on large screens. Emits BreadcrumbList JSON-LD.
 */
export function PageHeader({
  title,
  lead,
  crumbs = [],
  children,
  className,
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  className?: string;
}) {
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs];
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${siteConfig.siteUrl}${c.href === "/" ? "" : c.href}` } : {}),
    })),
  };

  return (
    <header className={cn("relative isolate overflow-hidden border-b border-border-light bg-paper", className)}>
      <div aria-hidden="true" className="rdx-grid-light absolute inset-0 -z-10 [mask-image:linear-gradient(to_left,black,transparent_75%)]" />
      <div
        aria-hidden="true"
        className="rdx-slash -z-10 hidden lg:block"
        style={{ right: "4%", top: "-20%", width: "11rem", height: "140%" }}
      />
      {crumbs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      )}
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 lg:px-8">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[14px] text-foreground/65">
              {trail.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {c.href && i < trail.length - 1 ? (
                    <Link href={c.href} className="hover:text-foreground">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current={i === trail.length - 1 ? "page" : undefined} className="text-foreground/80">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="mt-10 max-w-3xl lg:max-w-4xl">
          <h1 className="font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.03em] text-foreground sm:text-6xl">
            {title}
          </h1>
          {lead && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/65 sm:text-xl">
              {lead}
            </p>
          )}
          {children && <div className="mt-9">{children}</div>}
        </div>
      </div>
    </header>
  );
}
