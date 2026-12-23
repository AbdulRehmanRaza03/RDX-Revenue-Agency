import Link from "next/link";
import { stats } from "@/lib/social-proof";

/** Headline results under the hero. Renders only approved figures. */
export function ResultsStrip() {
  const approved = stats.filter((s) => s.approved);
  if (approved.length === 0) return null;

  return (
    <section aria-labelledby="results-strip-heading" className="border-b border-border-light bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
          <h2 id="results-strip-heading" className="text-[15px] font-semibold text-foreground" style={{ fontStretch: "100%" }}>
            Results so far, as of {approved[0].asOf}
          </h2>
          <Link href="/results" className="text-[15px] font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
            See all results
          </Link>
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {approved.map((s) => (
            <div key={s.label} className="flex flex-col border-l-2 border-accent pl-5">
              <dd className="order-1 font-display text-5xl font-extrabold tracking-[-0.03em] text-foreground" style={{ fontStretch: "116%" }}>
                {s.value}
                {s.suffix}
              </dd>
              <dt className="order-2 mt-2 text-[15px] leading-snug text-foreground/65">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
