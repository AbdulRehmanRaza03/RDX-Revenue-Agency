import Image from "next/image";
import { ShieldCheck } from "lucide-react";

/** Centered card used by the sign-in and setup screens. */
export function AuthCard({ title, lead, children }: { title: string; lead: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Image src="/logo-full-hd.png" alt="RDX Revenue Agency" width={1157} height={353} className="h-11 w-auto" priority />
          <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[13px] font-semibold text-foreground/70 shadow-sm">
            <ShieldCheck className="h-4 w-4 text-verified" aria-hidden="true" />
            Private admin area
          </p>
        </div>
        <div className="rounded-3xl border border-border-light bg-white p-8 shadow-[0_30px_60px_-40px_rgb(8_11_17/0.4)]">
          <h1 className="font-display text-2xl font-extrabold tracking-tight">{title}</h1>
          <p className="mt-2 text-[15px] leading-relaxed text-foreground/65">{lead}</p>
          <div className="mt-7">{children}</div>
        </div>
      </div>
    </div>
  );
}

export const inputClass =
  "h-12 w-full rounded-xl border border-border-light bg-white px-4 text-[16px] text-foreground focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15";
export const labelClass = "mb-1.5 block text-[14px] font-semibold text-foreground/80";
export const buttonClass =
  "inline-flex h-12 w-full items-center justify-center rounded-xl bg-ink text-[16px] font-semibold text-white transition-colors hover:bg-accent disabled:opacity-60";
