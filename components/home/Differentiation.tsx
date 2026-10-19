import { differentiationPoints } from "@/lib/content";

/**
 * Differentiation & methodology (Section 8.1.4).
 * How we work — honest, without trash-talking competitors.
 */
export function Differentiation() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
            What we stand for
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            We are not trying to be the biggest agency — just the one that is
            honest about the work and the results.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {differentiationPoints.map((point) => (
            <div
              key={point.title}
              className="rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark"
            >
              <h3 className="font-display text-lg font-semibold text-foreground">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
