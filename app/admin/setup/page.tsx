import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { AuthCard } from "@/components/admin/AuthCard";
import { SetupForm } from "@/components/admin/SetupForm";
import { adminCount } from "@/lib/server/auth";
import { databaseConfigured } from "@/lib/server/db";
import { DbMissing } from "@/components/admin/DbMissing";
import { setupToken } from "@/lib/server/local-secrets";

export const metadata: Metadata = { title: "Set up" };

async function SetupBody() {
  await connection();
  if (!databaseConfigured()) return <DbMissing />;
  const exists = (await adminCount()) > 0;
  const allowReset = process.env.ADMIN_ALLOW_RESET === "true";
  if (exists && !allowReset) {
    return (
      <p className="text-[15px] text-foreground/70">
        The admin account is already set up. <Link href="/admin/login" className="font-semibold text-accent">Go to sign in</Link>
      </p>
    );
  }
  if (!setupToken()) {
    return <p className="text-[15px] text-foreground/70">No setup token is available. Set ADMIN_SETUP_TOKEN in the host&rsquo;s environment variables.</p>;
  }
  return <SetupForm />;
}

export default function AdminSetupPage() {
  return (
    <AuthCard title="Set up the admin account" lead="One-time setup. Only someone with the setup token from your computer can do this.">
      <Suspense fallback={<p className="text-foreground/65">Loading…</p>}>
        <SetupBody />
      </Suspense>
    </AuthCard>
  );
}
