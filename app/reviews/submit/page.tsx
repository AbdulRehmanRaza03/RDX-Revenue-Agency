import type { Metadata } from "next";
import { ReviewForm } from "@/components/reviews/ReviewForm";

export const metadata: Metadata = {
  title: "Leave a Review",
  description: "Worked with RDX Revenue Agency? Share your experience. Reviews are checked before they are published.",
  alternates: { canonical: "/reviews/submit" },
  robots: { index: false, follow: true },
};

export default function SubmitReviewPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-foreground">Share your experience with RDX</h1>
        <p className="mt-4 text-[17px] leading-relaxed text-foreground/75">
          Thank you for working with us. Your honest feedback helps other B2B teams decide, and helps us improve. It takes about two
          minutes. We check every review before it appears on our website, and your email is never shown.
        </p>
        <div className="mt-10 rounded-2xl border border-border-light bg-white p-6 shadow-sm sm:p-8">
          <ReviewForm mode="client" />
        </div>
      </div>
    </div>
  );
}
