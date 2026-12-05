import { legalConfig } from "@/lib/legal";

interface LegalSection {
  id: string;
  title: string;
  body: React.ReactNode;
}

/** Optional header metadata shown beneath the title (e.g. effective date, URL). */
interface LegalMeta {
  effectiveDate?: string;
  lastUpdated?: string;
  website?: string;
  contact?: string;
}

/**
 * Shared legal page layout — table of contents, anchor navigation, back-to-top,
 * print-friendly, and consistent styling. Draft - to be reviewed by qualified
 * legal counsel before publication.
 */
export function LegalPage({
  title,
  intro,
  meta,
  sections,
}: {
  title: string;
  intro?: string;
  meta?: LegalMeta;
  sections: LegalSection[];
}) {
  const effectiveDate = meta?.effectiveDate ?? legalConfig.effectiveDate;
  const lastUpdated = meta?.lastUpdated ?? legalConfig.effectiveDate;

  return (
    <div className="bg-background">
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <h1 className="mt-8 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>

        {/* Header metadata: effective date, last updated, website, contact */}
        <div className="mt-4 flex flex-col gap-1.5 rounded-xl border border-border-light bg-surface-light px-4 py-3 text-sm text-foreground/75 dark:border-border-dark dark:bg-surface-dark">
          {meta?.effectiveDate && (
            <p>
              <span className="font-semibold text-foreground">Effective Date:</span>{" "}
              {effectiveDate}
            </p>
          )}
          <p>
            <span className="font-semibold text-foreground">Last Updated:</span>{" "}
            {lastUpdated}
          </p>
          {meta?.website && (
            <p>
              <span className="font-semibold text-foreground">Website:</span>{" "}
              <a href={meta.website} className="text-accent underline" rel="noopener noreferrer">
                {meta.website}
              </a>
            </p>
          )}
          {meta?.contact && (
            <p>
              <span className="font-semibold text-foreground">Contact:</span>{" "}
              <a href={`mailto:${meta.contact}`} className="text-accent underline">
                {meta.contact}
              </a>
            </p>
          )}
        </div>

        {intro && (
          <p className="mt-4 text-base leading-relaxed text-foreground/70">
            {intro}
          </p>
        )}

        {/* Table of contents */}
        <nav
          aria-label="Table of contents"
          className="mt-8 rounded-xl border border-border-light bg-surface-light p-5 dark:border-border-dark dark:bg-surface-dark"
        >
          <h2 className="text-xs font-bold uppercase tracking-wider text-foreground/60">
            Contents
          </h2>
          <ol className="mt-3 flex flex-col gap-1.5">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="text-sm text-foreground/75 underline-offset-2 hover:text-accent hover:underline"
                >
                  {i + 1}. {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Sections */}
        <div className="mt-10 flex flex-col gap-8 print:gap-6">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="font-display text-xl font-semibold text-foreground">
                {i + 1}. {s.title}
              </h2>
              <div className="mt-3 flex flex-col gap-3 text-sm leading-relaxed text-foreground/80 sm:text-base">
                {s.body}
              </div>
            </section>
          ))}
        </div>

        {/* Back to top */}
        <div className="mt-12 border-t border-border-light pt-6 dark:border-border-dark">
          <a
            href="#top"
            className="text-sm font-semibold text-accent hover:text-accent-hover"
          >
            ↑ Back to top
          </a>
        </div>
      </div>
    </div>
  );
}

/** Paragraph helper to keep section bodies concise. */
export function P({ children }: { children: React.ReactNode }) {
  return <p>{children}</p>;
}
