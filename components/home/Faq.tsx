import { faqs } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

/**
 * FAQ (Section 8.1.7).
 * Honest FAQ using native <details> elements for accessibility + no-JS support.
 * Includes FAQPage structured data (JSON-LD) for rich results.
 */
export function Faq() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        {/* FAQPage structured data for SEO rich snippets */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        <Reveal>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently asked questions
          </h2>
        </Reveal>

        <div className="mt-8 flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <Reveal key={faq.question} delay={i * 0.04}>
              <details className="group rounded-xl border border-border-light bg-surface-light transition-colors hover:border-accent/40 dark:border-border-dark dark:bg-surface-dark">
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
