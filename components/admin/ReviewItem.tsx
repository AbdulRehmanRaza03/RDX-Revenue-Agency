"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Pin, Star, Trash2, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ReviewView {
  id: number;
  when: string;
  source: "admin" | "client";
  status: "pending" | "approved" | "rejected";
  full_name: string;
  role: string | null;
  company: string | null;
  country: string | null;
  rating: number | null;
  quote: string;
  email: string | null;
  service: string | null;
  featured: boolean;
}

const badge: Record<ReviewView["status"], string> = {
  pending: "bg-amber-100 text-amber-800",
  approved: "bg-emerald-50 text-emerald-800",
  rejected: "bg-red-50 text-red-700",
};

export function ReviewItem({ review }: { review: ReviewView }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function patch(body: object) {
    setBusy(true);
    await fetch(`/api/admin/reviews/${review.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setBusy(false);
    router.refresh();
  }

  async function remove() {
    if (!confirm(`Delete the review from ${review.full_name}? This cannot be undone.`)) return;
    setBusy(true);
    await fetch(`/api/admin/reviews/${review.id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <li className={cn("rounded-2xl border bg-white p-5", review.status === "pending" ? "border-amber-300" : "border-border-light")}>
      <div className="flex flex-wrap items-center gap-2">
        <span className={cn("rounded-full px-2.5 py-1 text-[12px] font-bold capitalize", badge[review.status])}>{review.status}</span>
        <span className="rounded-full bg-paper px-2.5 py-1 text-[12px] font-semibold text-foreground/70">
          {review.source === "client" ? "Sent by client" : "Added by you"}
        </span>
        {review.featured && <span className="rounded-full bg-blue-tint px-2.5 py-1 text-[12px] font-bold text-accent">Pinned</span>}
        <span className="ml-auto text-[13px] text-foreground/65">{review.when}</span>
      </div>

      <div className="mt-3 flex items-center gap-0.5" aria-label={review.rating ? `${review.rating} out of 5 stars` : "No rating"}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Star key={n} className={cn("h-4 w-4", review.rating && n <= review.rating ? "fill-amber-400 text-amber-400" : "text-foreground/20")} aria-hidden="true" />
        ))}
      </div>
      <blockquote className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-foreground/85">“{review.quote}”</blockquote>
      <p className="mt-3 text-[14px]">
        <span className="font-semibold">{review.full_name}</span>
        <span className="text-foreground/70">
          {[review.role, review.company, review.country].filter(Boolean).length > 0 && " · "}
          {[review.role, review.company, review.country].filter(Boolean).join(" · ")}
        </span>
      </p>
      <p className="mt-1 text-[13px] text-foreground/65">
        {review.email ? `Email (private): ${review.email}` : "No email"}
        {review.service ? ` · Service: ${review.service}` : ""}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {review.status !== "approved" && (
          <button disabled={busy} onClick={() => patch({ status: "approved" })} className="inline-flex items-center gap-1.5 rounded-full bg-verified px-3.5 py-1.5 text-[14px] font-semibold text-white disabled:opacity-60">
            <Check className="h-4 w-4" aria-hidden="true" /> Approve and publish
          </button>
        )}
        {review.status !== "rejected" && (
          <button disabled={busy} onClick={() => patch({ status: "rejected" })} className="inline-flex items-center gap-1.5 rounded-full border border-border-light px-3.5 py-1.5 text-[14px] font-semibold disabled:opacity-60">
            <X className="h-4 w-4" aria-hidden="true" /> {review.status === "approved" ? "Unpublish" : "Reject"}
          </button>
        )}
        {review.status === "approved" && (
          <button disabled={busy} onClick={() => patch({ featured: !review.featured })} className="inline-flex items-center gap-1.5 rounded-full border border-border-light px-3.5 py-1.5 text-[14px] font-semibold disabled:opacity-60">
            <Pin className="h-4 w-4" aria-hidden="true" /> {review.featured ? "Unpin" : "Pin to top"}
          </button>
        )}
        <button disabled={busy} onClick={remove} className="ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[14px] font-semibold text-red-700 hover:bg-red-50 disabled:opacity-60">
          <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
        </button>
      </div>
    </li>
  );
}
