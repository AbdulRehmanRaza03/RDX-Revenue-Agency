import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ChevronRight, PenLine, ShieldCheck } from "lucide-react";
import { ReviewCard } from "@/components/home/Testimonials";
import { CtaButtons } from "@/components/ui/cta-buttons";
import { publishedReviews } from "@/lib/server/reviews";
import { baseUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Client Reviews",
  description:
    "Reviews from B2B companies that worked with RDX Revenue Agency on lead generation, cold email and appointment setting. Every review is checked before it is published.",
  alternates: { canonical: "/testimonials" },
};

async function ReviewList() {
  const reviews = await publishedReviews();
  if (reviews.length === 0) {
    return (
      <div className="mt-12 rounded-2xl border border-border-light bg-paper p-8 text-center">
        <p className="text-[17px] text-foreground/75">
          We publish reviews only with each client’s written permission. The first ones will appear here soon.
        </p>
      </div>
    );
  }
  return (
    <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {reviews.map((r) => (
        <li key={r.id}>
          <ReviewCard t={r} as="div" />
        </li>
      ))}
    </ul>
  );
}

export default function TestimonialsPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      { "@type": "ListItem", position: 2, name: "Client reviews", item: `${baseUrl}/testimonials` },
    ],
  };

  return (
    <div className="bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-1 text-[15px] text-foreground/70">
            <li>
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-4 w-4" />
            </li>
            <li aria-current="page" className="text-foreground">
              Client reviews
            </li>
          </ol>
        </nav>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-blue-tint px-3.5 py-1 text-[14px] font-bold text-accent">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Checked before publishing
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              What our clients say
            </h1>
            <p className="mt-4 text-[18px] leading-relaxed text-foreground/75">
              These reviews come from the people we worked with. We publish a review only after the client gives permission, and we
              never edit what they said.
            </p>
          </div>
          <Link
            href="/reviews/submit"
            className="inline-flex items-center gap-2 self-start rounded-full border border-ink px-5 py-3 text-[16px] font-semibold text-foreground hover:bg-ink hover:text-white lg:self-auto"
          >
            <PenLine className="h-4 w-4" aria-hidden="true" /> Worked with us? Leave a review
          </Link>
        </div>

        <Suspense fallback={<div className="mt-12 h-40 animate-pulse rounded-2xl bg-paper" />}>
          <ReviewList />
        </Suspense>

        <div className="mt-16 rounded-3xl bg-ink p-8 text-center text-white sm:p-12">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Want results you can review too?</h2>
          <p className="mx-auto mt-3 max-w-xl text-[16px] leading-relaxed text-white/75">
            Start with a 30-day pilot: verified prospects, personal outreach and a clear weekly report.
          </p>
          <div className="mt-8 flex justify-center">
            <CtaButtons />
          </div>
        </div>
      </section>
    </div>
  );
}
