/**
 * Technology company examples ticker.
 *
 * These are recognizable technology/software business names used ONLY as
 * examples of the types of companies RDX understands and serves. They are
 * NOT presented as clients, partners, or endorsements (accuracy rule).
 *
 * Each name is paired with a subtle industry badge for context.
 */
const techExamples: { name: string; category: string }[] = [
  { name: "Salesforce", category: "SaaS" },
  { name: "Slack", category: "SaaS" },
  { name: "Shopify", category: "SaaS" },
  { name: "HubSpot", category: "SaaS" },
  { name: "Zendesk", category: "SaaS" },
  { name: "Atlassian", category: "Software" },
  { name: "Stripe", category: "Fintech" },
  { name: "Datadog", category: "Software" },
  { name: "Twilio", category: "SaaS" },
  { name: "Zoom", category: "SaaS" },
  { name: "Notion", category: "SaaS" },
  { name: "Figma", category: "Software" },
  { name: "Airtable", category: "SaaS" },
  { name: "Intercom", category: "SaaS" },
  { name: "Asana", category: "SaaS" },
  { name: "MongoDB", category: "Software" },
];

/**
 * Industry ticker — a scrolling strip of example technology companies RDX
 * understands. Professional, subtle styling (no heavy decoration).
 */
export function IndustryTicker() {
  // Duplicate the list for a seamless loop.
  const items = [...techExamples, ...techExamples];

  return (
    <section className="border-y border-border-light bg-surface-light py-10 dark:border-border-dark dark:bg-surface-dark/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-wide text-foreground/50">
          Industries & businesses we serve
        </p>
        <p className="mx-auto mt-1 max-w-2xl text-center text-xs text-foreground/40">
          Examples of the technology and software companies we understand —
          not clients or endorsements.
        </p>
      </div>

      <div className="group relative mt-6 overflow-hidden">
        {/* Edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-linear-to-r from-surface-light to-transparent dark:from-surface-dark/40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-linear-to-l from-surface-light to-transparent dark:from-surface-dark/40" />

        <div className="flex w-max animate-ticker gap-4 group-hover:[animation-play-state:paused]">
          {items.map((item, i) => (
            <div
              key={`${item.name}-${i}`}
              className="flex shrink-0 items-center gap-3 rounded-xl border border-border-light bg-background px-5 py-3 shadow-sm dark:border-border-dark"
            >
              {/* Monogram mark */}
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent/10 font-display text-sm font-bold text-accent">
                {item.name.charAt(0)}
              </span>
              <div className="leading-tight">
                <span className="block font-display text-sm font-semibold text-foreground">
                  {item.name}
                </span>
                <span className="block text-[11px] text-foreground/50">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
