import { Star } from "lucide-react";
import { testimonials, type Testimonial } from "@/lib/social-proof";

/**
 * Client reviews as two slow, opposite-direction scrolling rows (a "ticker").
 * Pauses on hover/focus and becomes a static, wrapping grid for visitors who
 * prefer reduced motion. Renders only approved reviews with written consent;
 * hidden entirely when there are none.
 */
export function Testimonials() {
  const approved = testimonials.filter((t) => t.approved && t.writtenConsent);
  if (approved.length === 0) return null;

  const half = Math.ceil(approved.length / 2);
  const rows = approved.length > 3 ? [approved.slice(0, half), approved.slice(half)] : [approved];
  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: approved.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Review",
        reviewBody: t.quote,
        author: { "@type": "Person", name: t.name },
        ...(t.rating ? { reviewRating: { "@type": "Rating", ratingValue: t.rating, bestRating: 5 } } : {}),
      },
    })),
  };

  return (
    <section aria-labelledby="reviews-heading" className="overflow-hidden bg-paper py-24 sm:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="reviews-heading"
          className="max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-5xl"
        >
          What clients say about working with us.
        </h2>
      </div>

      <div className="mt-14 space-y-5">
        {rows.map((row, r) => (
          <div key={r} className="review-marquee group relative">
            <ul
              className={`review-track flex w-max gap-5 ${r % 2 ? "review-track-reverse" : ""}`}
            >
              {[...row, ...row].map((t, i) => (
                <ReviewCard key={`${t.name}-${i}`} t={t} hidden={i >= row.length} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function ReviewCard({ t, hidden }: { t: Testimonial; hidden: boolean }) {
  const rating = Math.max(0, Math.min(5, Math.round(t.rating ?? 5)));
  return (
    <li
      aria-hidden={hidden || undefined}
      className="flex w-[22rem] shrink-0 flex-col rounded-xl border border-border-light bg-white p-6 sm:w-[26rem]"
    >
      <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`} role="img">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${i < rating ? "fill-amber-400 text-amber-400" : "text-foreground/15"}`}
            aria-hidden="true"
          />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground/80">{t.quote}</blockquote>
      <footer className="mt-6 flex items-center gap-3 border-t border-border-light pt-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-[13px] font-bold text-white">
          {t.avatarInitials}
        </span>
        <span className="min-w-0">
          <span className="block truncate font-semibold text-foreground">{t.name}</span>
          <span className="block truncate text-[13px] text-foreground/60">
            {t.role}
            {t.company ? `, ${t.company}` : ""}
            {t.location ? ` · ${t.location}` : ""}
          </span>
        </span>
      </footer>
    </li>
  );
}
