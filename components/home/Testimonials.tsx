import Link from "next/link";
import { Star } from "lucide-react";
import { publishedReviews, type PublicReview } from "@/lib/server/reviews";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}

/**
 * Client reviews from the admin dashboard, as two slow, opposite-direction
 * scrolling rows. Only reviews the owner approved (with the client's
 * publishing consent) are shown. Hidden entirely while there are none.
 */
export async function Testimonials() {
  const approved = await publishedReviews();
  if (approved.length === 0) return null;

  const half = Math.ceil(approved.length / 2);
  const rows = approved.length > 3 ? [approved.slice(0, half), approved.slice(half)] : [approved];

  return (
    <section aria-labelledby="reviews-heading" className="overflow-hidden bg-paper py-24 sm:py-28">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-end sm:px-6 lg:px-8">
        <h2
          id="reviews-heading"
          className="max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-5xl"
        >
          What clients say about working with us.
        </h2>
        <Link href="/testimonials" className="text-[16px] font-semibold text-accent hover:underline">
          Read all reviews
        </Link>
      </div>

      <div className="mt-14 space-y-5">
        {rows.map((row, r) => (
          <div key={r} className="review-marquee group relative">
            <ul className={`review-track flex w-max gap-5 ${r % 2 ? "review-track-reverse" : ""}`}>
              {(approved.length > 3 ? [...row, ...row] : row).map((t, i) => (
                <ReviewCard key={`${t.id}-${i}`} t={t} hidden={i >= row.length} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ReviewCard({ t, hidden = false, as = "li" }: { t: PublicReview; hidden?: boolean; as?: "li" | "div" }) {
  const rating = t.rating ? Math.max(1, Math.min(5, t.rating)) : null;
  const Tag = as;
  return (
    <Tag
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 flex-col rounded-xl border border-border-light bg-white p-6 ${as === "li" ? "w-[22rem] sm:w-[26rem]" : "h-full"}`}
    >
      {rating && (
        <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`} role="img">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={`h-4 w-4 ${i < rating ? "fill-amber-400 text-amber-400" : "text-foreground/15"}`} aria-hidden="true" />
          ))}
        </div>
      )}
      <blockquote className="mt-4 flex-1 whitespace-pre-line text-[15px] leading-relaxed text-foreground/80">“{t.quote}”</blockquote>
      <footer className="mt-6 flex items-center gap-3 border-t border-border-light pt-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-[13px] font-bold text-white" aria-hidden="true">
          {initials(t.name)}
        </span>
        <span className="min-w-0">
          <span className="block truncate font-semibold text-foreground">{t.name}</span>
          <span className="block truncate text-[13px] text-foreground/70">
            {[t.role, t.company].filter(Boolean).join(", ")}
            {t.country ? ` · ${t.country}` : ""}
          </span>
        </span>
      </footer>
    </Tag>
  );
}
