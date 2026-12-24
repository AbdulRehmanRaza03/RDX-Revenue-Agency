"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Activity, Inbox, LayoutDashboard, LogOut, Menu, ShieldCheck, Star, Users, X, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/visitors", label: "Visitors", icon: Users },
  { href: "/admin/leads", label: "Form submissions", icon: Inbox },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
  { href: "/admin/activity", label: "Activity log", icon: Activity },
  { href: "/admin/security", label: "Security", icon: ShieldCheck },
];

export function Shell({ email, newLeads, pendingReviews = 0, children }: { email: string; newLeads: number; pendingReviews?: number; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="px-6 pb-6 pt-7">
        <span className="inline-flex rounded-xl bg-white px-3 py-2">
          <span className="flex items-center gap-2.5"><Image src="/logo-circle.png" alt="" width={512} height={512} className="h-9 w-9 rounded-full" /><span className="font-display text-[18px] font-extrabold text-ink">RDX</span></span>
        </span>
        <p className="mt-3 text-[13px] font-semibold text-white/65">Admin dashboard</p>
      </div>
      <nav className="flex-1 space-y-1 px-3" aria-label="Admin">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = href === "/admin" ? pathname === "/admin" : pathname?.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors",
                active ? "bg-white text-ink" : "text-white/75 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span className="flex-1">{label}</span>
              {href === "/admin/leads" && newLeads > 0 && (
                <span className="rounded-full bg-accent px-2 py-0.5 text-[12px] font-bold text-white">{newLeads}</span>
              )}
              {href === "/admin/reviews" && pendingReviews > 0 && (
                <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[12px] font-bold text-ink">{pendingReviews}</span>
              )}
            </Link>
          );
        })}
      </nav>
      <div className="space-y-1 border-t border-white/10 px-3 py-4">
        <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] text-white/70 hover:bg-white/10 hover:text-white">
          <ExternalLink className="h-4 w-4" aria-hidden="true" /> View website
        </a>
        <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] text-white/70 hover:bg-white/10 hover:text-white">
          <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
        </button>
        <p className="truncate px-3 pt-2 text-[12px] text-white/65">{email}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen lg:pl-64">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 bg-ink lg:block">{sidebar}</aside>

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border-light bg-white px-4 lg:hidden">
        <span className="flex items-center gap-2"><Image src="/logo-circle.png" alt="" width={512} height={512} className="h-8 w-8 rounded-full" /><span className="font-display text-[17px] font-extrabold">RDX Admin</span></span>
        <button onClick={() => setOpen(true)} aria-label="Open menu" className="rounded-lg p-2 hover:bg-paper">
          <Menu className="h-6 w-6" />
        </button>
      </header>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-ink">
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="absolute right-3 top-3 rounded-lg p-2 text-white hover:bg-white/10">
              <X className="h-5 w-5" />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">{children}</div>
    </div>
  );
}
