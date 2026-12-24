import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ExternalLink } from "lucide-react";
import { Card, Loading, PageTitle, formatTime } from "@/components/admin/ui";
import { ReviewItem, type ReviewView } from "@/components/admin/ReviewItem";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import { CopyLink } from "@/components/admin/CopyLink";
import { requireAdmin } from "@/lib/server/auth";
import { REVIEW_STATUSES, allReviews, reviewCounts, type ReviewStatus } from "@/lib/server/reviews";
import { baseUrl } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Reviews" };

async function Body({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const sp = await searchParams;
  const status = typeof sp.status === "string" && (REVIEW_STATUSES as readonly string[]).includes(sp.status) ? (sp.status as ReviewStatus) : undefined;
  const [rows, counts] = await Promise.all([allReviews(status), reviewCounts()]);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const views: ReviewView[] = rows.map((r) => ({
    id: r.id,
    when: formatTime(Number(r.created_at)),
    source: r.source,
    status: r.status,
    full_name: r.full_name,
    role: r.role,
    company: r.company,
    country: r.country,
    rating: r.rating == null ? null : Number(r.rating),
    quote: r.quote,
    email: r.email,
    service: r.service,
    featured: r.featured === 1,
  }));
  const tabs = [
    { id: "", label: `All (${total})` },
    { id: "pending", label: `Waiting for approval (${counts.pending ?? 0})` },
    { id: "approved", label: `Published (${counts.approved ?? 0})` },
    { id: "rejected", label: `Rejected (${counts.rejected ?? 0})` },
  ];
  const shareUrl = `${baseUrl}/reviews/submit`;

  return (
    <>
      <PageTitle title="Reviews" lead="Add reviews you received, or approve the ones clients send. Only approved reviews appear on the website.">
        <a href="/testimonials" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-border-light bg-white px-4 py-2 text-[14px] font-semibold">
          <ExternalLink className="h-4 w-4" aria-hidden="true" /> View public page
        </a>
      </PageTitle>

      <div className="grid gap-6 xl:grid-cols-5">
        <div className="space-y-6 xl:col-span-3">
          <nav aria-label="Filter reviews" className="flex flex-wrap gap-2">
            {tabs.map((t) => (
              <Link
                key={t.id}
                href={t.id ? `/admin/reviews?status=${t.id}` : "/admin/reviews"}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-[14px] font-semibold",
                  (status ?? "") === t.id ? "bg-ink text-white" : "border border-border-light bg-white text-foreground/70 hover:text-foreground"
                )}
              >
                {t.label}
              </Link>
            ))}
          </nav>
          {views.length === 0 ? (
            <Card>
              <p className="text-[15px] text-foreground/70">No reviews here yet. Add one on the right, or send the review link to a happy client.</p>
            </Card>
          ) : (
            <ul className="space-y-4">
              {views.map((v) => (
                <ReviewItem key={v.id} review={v} />
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-6 xl:col-span-2">
          <Card title="Ask a client for a review">
            <p className="text-[14px] leading-relaxed text-foreground/70">
              Send this link to a client. Their review arrives here as “waiting for approval” and goes live only after you approve it.
            </p>
            <CopyLink url={shareUrl} />
          </Card>
          <Card title="Add a review yourself">
            <p className="mb-4 text-[14px] leading-relaxed text-foreground/70">
              For reviews clients sent you by email, WhatsApp or LinkedIn. Use their exact words and only with their permission.
            </p>
            <ReviewForm mode="admin" />
          </Card>
        </div>
      </div>
    </>
  );
}

export default function ReviewsAdminPage(props: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <Suspense fallback={<Loading />}>
      <Body {...props} />
    </Suspense>
  );
}
