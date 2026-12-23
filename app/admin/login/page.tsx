import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/admin/AuthCard";
import { LoginForm } from "@/components/admin/LoginForm";
import { DbMissing } from "@/components/admin/DbMissing";
import { databaseConfigured } from "@/lib/server/db";

export const metadata: Metadata = { title: "Sign in" };

export default function AdminLoginPage() {
  return (
    <AuthCard title="Sign in" lead="Enter your email and password, then the code from your authenticator app.">
      {databaseConfigured() ? <LoginForm /> : <DbMissing />}
      <p className="mt-6 text-center text-[13px] text-foreground/50">
        First time here? <Link href="/admin/setup" className="font-semibold text-accent">Set up the admin account</Link>
      </p>
    </AuthCard>
  );
}
