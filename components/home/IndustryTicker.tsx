import * as React from "react";

/**
 * Enterprise & B2B Technology Ecosystem Ticker.
 * Clean, high-contrast monochrome vector logos that hover into brand colors,
 * demonstrating compatibility with top B2B sales stacks, CRMs, and databases.
 */
interface TechBrand {
  name: string;
  category: string;
  svg: React.ReactNode;
}

const techBrands: TechBrand[] = [
  {
    name: "Salesforce",
    category: "CRM & Enterprise",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 100 70" fill="currentColor">
        <path d="M41.7 15.6c4.2-4.5 10.2-7.3 16.8-7.3 11 0 20.3 7.8 22.4 18.2 3.6 1.4 6.8 3.9 9 7.1 3.5 5 4.6 11.2 3.1 17.1-1.5 5.9-5.4 10.8-10.7 13.5-3.3 1.7-7 2.6-10.8 2.6H24.3c-5.8 0-11.4-2.3-15.5-6.5C4.7 63.5 2.4 57.9 2.4 52c0-5.4 2-10.5 5.6-14.6 3.6-4 8.6-6.4 13.9-6.7 1.5-6.5 5.3-12.2 10.7-16 2.8-2 6-3.4 9.1-4.1z" />
      </svg>
    ),
  },
  {
    name: "HubSpot",
    category: "Inbound & CRM",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 100 100" fill="currentColor">
        <circle cx="50" cy="50" r="16" />
        <circle cx="82" cy="32" r="9" />
        <circle cx="82" cy="68" r="9" />
        <path d="M50 34V16M50 66v18M66 50h18M18 50h16" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Stripe",
    category: "Fintech & SaaS",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 60 25" fill="currentColor">
        <path d="M59.6 12.3c0-6-4.6-10.6-11.4-10.6-6.9 0-11.6 4.7-11.6 10.7 0 7.3 5.7 10.5 12.5 10.5 3.3 0 6.2-.7 8.2-1.8v-4.5c-2 1-4.6 1.6-7.3 1.6-3.6 0-6.7-1.4-7.1-4.2h16.6c.1-.6.1-1.1.1-1.7zm-16.8-1.5c.3-2.5 2.3-4.1 5.3-4.1 2.9 0 4.9 1.6 5.2 4.1h-10.5zM22.8 1.8c-2.8 0-4.6 1.4-5.6 2.3V2.1H12v20.4h5.2v-11c1.3-1.6 3.4-2.4 5.3-2.4 3.7 0 6 2.6 6 6.7v6.7h5.2v-7.3c0-6-3.8-13.4-10.9-13.4zM3.4 8.7c0-1.6 1.3-2.3 3.4-2.3 3.1 0 7 1 9.4 2.3V3.6C13.8 2.6 10.5 1.8 6.8 1.8 1.8 1.8 0 4.4 0 8.4c0 6.7 9.2 5.6 9.2 8.5 0 1.8-1.6 2.5-3.8 2.5-3.3 0-7.8-1.4-10.4-2.8v5.3c2.7 1.2 6.6 1.8 10.4 1.8 5.4 0 7.4-2.7 7.4-6.8 0-7.1-9.4-5.9-9.4-8.2z" />
      </svg>
    ),
  },
  {
    name: "Snowflake",
    category: "Cloud Data",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
        <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
      </svg>
    ),
  },
  {
    name: "Datadog",
    category: "Monitoring & DevOps",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.93V18h-2v-1.07c-1.85-.35-3-1.6-3.08-3.33h1.88c.08.85.67 1.55 1.7 1.75V11.8c-1.55-.42-3.5-.95-3.5-2.8 0-1.5 1.2-2.7 3-2.93V5h2v1.07c1.55.3 2.7 1.35 2.85 2.93h-1.88c-.12-.75-.65-1.35-1.47-1.52v3.42c1.7.47 3.5 1.05 3.5 2.9 0 1.62-1.3 2.8-3 3.13z" />
      </svg>
    ),
  },
  {
    name: "Slack",
    category: "Productivity",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 127 127" fill="currentColor">
        <path d="M27.2 80c0 7.3-5.9 13.2-13.2 13.2C6.7 93.2.8 87.3.8 80c0-7.3 5.9-13.2 13.2-13.2h13.2V80zm6.6 0c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2v33c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V80zM47 27.2c-7.3 0-13.2-5.9-13.2-13.2C33.8 6.7 39.7.8 47 .8c7.3 0 13.2 5.9 13.2 13.2v13.2H47zm0 6.6c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H14c-7.3 0-13.2-5.9-13.2-13.2 0-7.3 5.9-13.2 13.2-13.2h33zM99.8 47c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H99.8V47zm-6.6 0c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V14c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2v33zM80 99.8c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V99.8H80zm0-6.6c-7.3 0-13.2-5.9-13.2-13.2 0-7.3 5.9-13.2 13.2-13.2h33c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H80z" />
      </svg>
    ),
  },
  {
    name: "MongoDB",
    category: "Database",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C11.5 2 11 3 11 4.5c0 3.5-3 6.5-3 10.5 0 4 3 7 4 7s4-3 4-7c0-4-3-7-3-10.5C13 3 12.5 2 12 2zm0 18c-.8 0-1.5-.7-1.5-1.5S11.2 17 12 17s1.5.7 1.5 1.5S12.8 20 12 20z" />
      </svg>
    ),
  },
  {
    name: "Zendesk",
    category: "Customer Support",
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11 2L2 14h9V2zm2 20l9-12h-9v12zM2 17c0 2.8 2.2 5 5 5h4v-5H2zm15-10c0-2.8-2.2-5-5-5h-4v5h9z" />
      </svg>
    ),
  },
];

export function IndustryTicker() {
  const items = [...techBrands, ...techBrands];

  return (
    <section className="relative border-y border-border-light bg-surface-light/80 py-8 backdrop-blur dark:border-border-dark dark:bg-surface-dark/60">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-border-light bg-background/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent dark:border-border-dark">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-ping" />
          Multi-Channel Ecosystem &amp; ICP Targeting Stack
        </div>
        <p className="mt-2 text-xs font-medium text-foreground/60">
          We research, enrich, and run compliant outbound campaigns across mid-market &amp; enterprise technology environments
        </p>
      </div>

      <div className="group relative mt-6 overflow-hidden">
        {/* Soft gradient edge masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-surface-light via-surface-light/80 to-transparent dark:from-surface-dark dark:via-surface-dark/80" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-surface-light via-surface-light/80 to-transparent dark:from-surface-dark dark:via-surface-dark/80" />

        <div className="flex w-max animate-ticker items-center gap-6 group-hover:[animation-play-state:paused]">
          {items.map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="flex shrink-0 items-center gap-3.5 rounded-xl border border-border-light/80 bg-background/90 px-5 py-3 shadow-sm transition-all duration-300 hover:scale-105 hover:border-accent/40 hover:shadow-md dark:border-border-dark/80 dark:bg-surface-dark"
            >
              <div className="text-foreground/70 transition-colors group-hover:text-accent">
                {brand.svg}
              </div>
              <div>
                <span className="block font-display text-xs font-bold text-foreground">
                  {brand.name}
                </span>
                <span className="block text-[10px] font-medium text-foreground/50">
                  {brand.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
