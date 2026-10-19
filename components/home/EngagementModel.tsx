import { engagementModel } from "@/lib/content";

/**
 * Engagement model / pilot explanation (Section 8.1.6).
 * What a first engagement looks like, step by step.
 */
export function EngagementModel() {
  return (
    <section className="bg-surface-light py-20 dark:bg-surface-dark">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
            How a first engagement works
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            We start small and prove the process before scaling. No long
            commitments up front.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {engagementModel.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-border-light bg-background p-6 dark:border-border-dark"
            >
              <span className="font-mono text-sm font-semibold text-accent">
                {item.step}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
