import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckCircle2 } from "lucide-react";
import { Card, Country, Loading, PageTitle, formatTime, timeAgo } from "@/components/admin/ui";
import { ChangePasswordForm, RevokeButton } from "@/components/admin/SecurityForms";
import { listSessions, requireAdmin } from "@/lib/server/auth";
import { auditLog } from "@/lib/server/analytics";
import { parseUserAgent } from "@/lib/server/request-info";

export const metadata: Metadata = { title: "Security" };

const protections = [
  "Two-step sign-in: password plus a 6-digit code from your authenticator app",
  "Each code works only once and expires after 30 seconds",
  "5 wrong attempts from one network locks sign-in for 15 minutes",
  "Passwords stored with scrypt hashing — never in plain text",
  "Sessions last 12 hours, in secure http-only cookies",
  "Changing the password signs out every other device",
  "Admin pages are hidden from Google and cannot be embedded in other sites",
];

async function Body() {
  const { admin, sessionId } = await requireAdmin();
  const [sessions, recent] = await Promise.all([listSessions(admin.id), auditLog(15, "security")]);

  return (
    <>
      <PageTitle title="Security" lead={`Signed in as ${admin.email}`} />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="Protection in place" className="lg:col-span-1">
          <ul className="space-y-3">
            {protections.map((p) => (
              <li key={p} className="flex gap-2.5 text-[14px] text-foreground/75">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-verified" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Change password" className="lg:col-span-2">
          <ChangePasswordForm />
        </Card>
      </div>

      <Card title="Devices signed in" className="mt-6" action={sessions.length > 1 ? <RevokeButton label="Sign out all other devices" /> : null}>
        <ul className="divide-y divide-border-light">
          {sessions.map((s) => {
            const ua = parseUserAgent(s.user_agent ?? "");
            return (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-[14px]">
                <span>
                  <span className="font-semibold">{ua.browser} on {ua.os}</span>
                  {s.id === sessionId && <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-[12px] font-bold text-emerald-700">This device</span>}
                  <span className="block text-foreground/55">
                    <Country code={s.country} /> · {s.ip} · signed in {formatTime(Number(s.created_at))} · active {timeAgo(Number(s.last_seen_at))}
                  </span>
                </span>
                {s.id !== sessionId && <RevokeButton id={s.id} />}
              </li>
            );
          })}
        </ul>
      </Card>

      <Card title="Recent sign-in activity" className="mt-6">
        <ul className="divide-y divide-border-light">
          {recent.map((r) => (
            <li key={r.id} className="flex flex-wrap justify-between gap-2 py-2.5 text-[14px]">
              <span className={r.action === "login_failed" || r.action === "setup_token_rejected" ? "font-semibold text-red-600" : ""}>
                {r.action.replace(/_/g, " ")} {r.detail ? `— ${r.detail}` : ""}
              </span>
              <span className="text-foreground/50">
                {r.ip} · {formatTime(r.created_at)}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}

export default function SecurityPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Body />
    </Suspense>
  );
}
