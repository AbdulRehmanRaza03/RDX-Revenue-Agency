import Link from "next/link";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/content";
import { siteConfig } from "@/lib/siteConfig";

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
 * FAQ. Native <details> disclosure (keyboard and screen-reader friendly,
 * no JS), with FAQPage structured data for search.
 */
export function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="border-t border-border-light bg-white py-24 sm:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2
              id="faq-heading"
              className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-5xl"
            >
              Questions, answered plainly.
            </h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-foreground/65">
              Something specific about your market or ICP? Ask the founder
              directly.
            </p>
            <div className="mt-8 flex flex-col items-start gap-3">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center rounded-md bg-ink px-6 text-[15px] font-semibold text-white transition-colors hover:bg-accent"
              >
                {siteConfig.primaryCta.label}
              </Link>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="text-[15px] font-semibold text-foreground underline decoration-foreground/25 underline-offset-4 hover:decoration-accent"
              >
                {siteConfig.contactEmail}
              </a>
            </div>
          </div>
        </div>

        <div className="divide-y divide-border-light border-y border-border-light lg:col-span-8">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-bold tracking-tight text-foreground [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus
                  className="h-5 w-5 shrink-0 text-accent transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-6 text-[16px] leading-relaxed text-foreground/70">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
