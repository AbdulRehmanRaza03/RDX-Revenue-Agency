"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

async function post(body: object) {
  const res = await fetch("/api/admin/security", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  return { ok: res.ok && data.ok === true, error: data.error ?? "Something went wrong." };
}

const input = "h-11 w-full rounded-xl border border-border-light bg-white px-3 text-[15px] focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15";

export function ChangePasswordForm() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (next !== confirmPw) return setMsg({ ok: false, text: "New passwords do not match." });
    setBusy(true);
    const r = await post({ action: "password", current, next, code });
    setBusy(false);
    setMsg(r.ok ? { ok: true, text: "Password changed. Other devices were signed out." } : { ok: false, text: r.error });
    if (r.ok) {
      setCurrent("");
      setNext("");
      setConfirmPw("");
      setCode("");
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="mb-1 block text-[13px] font-semibold text-foreground/70" htmlFor="cur">Current password</label>
        <input id="cur" type="password" autoComplete="current-password" required value={current} onChange={(e) => setCurrent(e.target.value)} className={input} />
      </div>
      <div>
        <label className="mb-1 block text-[13px] font-semibold text-foreground/70" htmlFor="code">Authenticator code</label>
        <input id="code" inputMode="numeric" autoComplete="one-time-code" maxLength={7} required value={code} onChange={(e) => setCode(e.target.value.replace(/[^\d ]/g, ""))} className={`${input} font-mono tracking-widest`} />
      </div>
      <div>
        <label className="mb-1 block text-[13px] font-semibold text-foreground/70" htmlFor="new">New password</label>
        <input id="new" type="password" autoComplete="new-password" required minLength={12} value={next} onChange={(e) => setNext(e.target.value)} className={input} />
      </div>
      <div>
        <label className="mb-1 block text-[13px] font-semibold text-foreground/70" htmlFor="new2">Confirm new password</label>
        <input id="new2" type="password" autoComplete="new-password" required value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} className={input} />
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button disabled={busy} className="h-11 rounded-xl bg-ink px-6 text-[14px] font-semibold text-white hover:bg-accent disabled:opacity-60">
          {busy ? "Saving…" : "Change password"}
        </button>
        {msg && <p className={msg.ok ? "text-[14px] text-emerald-700" : "text-[14px] text-red-600"}>{msg.text}</p>}
      </div>
    </form>
  );
}

export function RevokeButton({ id, label = "Sign out" }: { id?: string; label?: string }) {
  const router = useRouter();
  return (
    <button
      onClick={async () => {
        await post(id ? { action: "revoke", id } : { action: "revoke-others" });
        router.refresh();
      }}
      className="rounded-lg border border-border-light px-3 py-1.5 text-[13px] font-semibold text-foreground/70 hover:border-red-300 hover:text-red-600"
    >
      {label}
    </button>
  );
}
