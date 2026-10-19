import { faqs } from "@/lib/content";

/**
 * FAQ (Section 8.1.7).
 * Honest FAQ using native <details> elements for accessibility and no-JS support.
 */
export function Faq() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
          Frequently asked questions
        </h2>

        <div className="mt-8 flex flex-col gap-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-border-light bg-surface-light dark:border-border-dark dark:bg-surface-dark"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-display text-base font-semibold text-foreground">
                {faq.question}
                <span
                  className="text-accent transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-foreground/70">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
