import { siteConfig } from "@/lib/siteConfig";

/**
 * Industry ticker — a horizontally scrolling strip of the industries RDX
 * serves. Uses neutral industry LABELS (not client logos) to avoid implying
 * endorsement or client relationships (accuracy rule).
 */
export function IndustryTicker() {
  // Duplicate the list for a seamless loop.
  const items = [...siteConfig.industries, ...siteConfig.industries];

  return (
    <section className="border-y border-border-light bg-background py-8 dark:border-border-dark">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-foreground/60">
          Industries & businesses we serve
        </p>
      </div>
      <div className="group relative mt-5 overflow-hidden">
        {/* Edge fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-background to-transparent" />

        <div className="flex w-max animate-ticker gap-8 group-hover:[animation-play-state:paused]">
          {items.map((industry, i) => (
            <span
              key={`${industry}-${i}`}
              className="whitespace-nowrap rounded-full border border-border-light bg-surface-light px-6 py-3 font-display text-base font-semibold text-foreground/80 dark:border-border-dark dark:bg-surface-dark"
            >
              {industry}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
