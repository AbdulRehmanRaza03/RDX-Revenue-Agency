/**
 * Business/industry type ticker.
 *
 * A neutral, horizontally scrolling strip that lists the kinds of B2B
 * businesses RDX understands and serves. It intentionally does NOT display
 * recognizable company logos, because RDX has no verified client, partner, or
 * endorsement relationship with those brands. The strip communicates category
 * familiarity only, not affiliation.
 */
const businesses = [
  "B2B SaaS Companies",
  "IT & Software Companies",
  "Software Development Agencies",
  "Technology Companies",
  "B2B Service Providers",
  "Business Consulting Firms",
  "Fintech Platforms",
  "Marketing Technology",
  "Cybersecurity Providers",
  "Cloud & DevOps Services",
];

export function IndustryTicker() {
  const items = [...businesses, ...businesses];

  return (
    <section className="relative border-y border-border-light bg-surface-light/80 py-8 backdrop-blur dark:border-border-dark dark:bg-surface-dark/60">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-border-light bg-background/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent dark:border-border-dark">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-ping" />
          Industries &amp; Businesses We Serve
        </div>
        <p className="mt-2 text-xs font-medium text-foreground/60">
          We research, verify, and run compliant outbound campaigns across B2B technology and services businesses
        </p>
      </div>

      <div className="group relative mt-6 overflow-hidden">
        {/* Soft gradient edge masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-surface-light via-surface-light/80 to-transparent dark:from-surface-dark dark:via-surface-dark/80" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-surface-light via-surface-light/80 to-transparent dark:from-surface-dark dark:via-surface-dark/80" />

        <div className="flex w-max animate-ticker items-center gap-3 group-hover:[animation-play-state:paused]">
          {items.map((label, i) => (
            <div
              key={`${label}-${i}`}
              className="flex shrink-0 items-center gap-2 rounded-xl border border-border-light/80 bg-background/90 px-5 py-3 text-foreground shadow-sm transition-all duration-300 hover:border-accent/40 hover:shadow-md dark:border-border-dark/80 dark:bg-surface-dark"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent/60" aria-hidden="true" />
              <span className="whitespace-nowrap font-display text-xs font-bold text-foreground">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
