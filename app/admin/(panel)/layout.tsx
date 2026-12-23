import { Suspense } from "react";
import { Shell } from "@/components/admin/Shell";
import { requireAdmin } from "@/lib/server/auth";
import { leadCounts } from "@/lib/server/analytics";

async function Guard({ children }: { children: React.ReactNode }) {
  const { admin } = await requireAdmin();
  const counts = await leadCounts();
  return (
    <Shell email={admin.email} newLeads={counts.new ?? 0}>
      {children}
    </Shell>
  );
}

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="p-10 text-foreground/50">Loading…</div>}>
      <Guard>{children}</Guard>
    </Suspense>
  );
}
