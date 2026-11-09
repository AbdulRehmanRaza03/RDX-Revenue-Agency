import Link from "next/link";
import { faqs } from "@/lib/content";
import { siteConfig } from "@/lib/siteConfig";
import { Reveal } from "@/components/ui/reveal";
import { ArrowRight, HelpCircle, Mail, MessageSquare, ShieldCheck } from "lucide-react";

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
 * FAQ:
 * 2-Column layout maximizing screen real estate (no empty borders).
 * Left column features direct consultation and support links; right column holds accordions.
 */
export function Faq() {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* FAQPage structured data for SEO rich snippets */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Sticky Consultation Box */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="sticky top-24">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3.5 py-1 text-xs font-bold text-accent">
                  <HelpCircle className="h-3.5 w-3.5" />
                  Direct &amp; Honest Answers
                </span>

                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  Frequently asked questions
                </h2>

                <p className="mt-4 text-base leading-relaxed text-foreground/75">
                  Everything you need to know about our data verification, cold
                  email deliverability protocols, pilot structure, and reporting.
                </p>

                {/* Direct Founder Inquiry Card */}
                <div className="mt-8 rounded-2xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <MessageSquare className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-foreground">
                        Have a specific campaign scenario?
                      </h3>
                      <p className="text-xs text-foreground/60">
                        Chat directly with founder Abdul Rehman Raza
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-foreground/70">
                    If you have questions about your specific market, niche ICP, or custom CRM integrations, reach out directly.
                  </p>

                  <div className="mt-5 flex flex-col gap-2.5">
                    <Link
                      href="/contact"
                      className="flex items-center justify-center gap-2 rounded-xl bg-accent py-2.5 text-xs font-bold text-white transition-colors hover:bg-accent-hover"
                    >
                      Book 20-Min Discovery Call
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={`mailto:${siteConfig.contactEmail}`}
                      className="flex items-center justify-center gap-2 rounded-xl border border-border-light bg-background py-2 text-xs font-semibold text-foreground/80 hover:text-foreground dark:border-border-dark"
                    >
                      <Mail className="h-3.5 w-3.5 text-accent" />
                      {siteConfig.contactEmail}
                    </a>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-border-light/80 pt-4 text-[11px] text-foreground/60 dark:border-border-dark/80">
                    <ShieldCheck className="h-4 w-4 text-success" />
                    <span>CAN-SPAM &amp; GDPR compliant sending protocols</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column Accordion */}
          <div className="lg:col-span-7">
            <div className="flex flex-col gap-3.5">
              {faqs.map((faq, i) => (
                <Reveal key={faq.question} delay={i * 0.04}>
                  <details className="group rounded-2xl border border-border-light bg-surface-light p-5 transition-all duration-200 hover:border-accent/40 hover:shadow-sm dark:border-border-dark dark:bg-surface-dark">
                    <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-base font-bold text-foreground">
                      {faq.question}
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-bold text-accent transition-transform group-open:rotate-45"
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-4 text-sm leading-relaxed text-foreground/75 border-t border-border-light/60 pt-3 dark:border-border-dark/60">
                      {faq.answer}
                    </p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
