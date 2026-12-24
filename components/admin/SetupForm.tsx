"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { buttonClass, inputClass, labelClass } from "./AuthCard";

async function post(body: object) {
  const res = await fetch("/api/admin/setup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; qr?: string; secret?: string };
  return { ok: res.ok && data.ok === true, error: data.error ?? "Something went wrong. Try again.", qr: data.qr, secret: data.secret };
}

/** First-time setup: setup token, email and password, then link an authenticator app. */
export function SetupForm() {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [qr, setQr] = useState<{ img: string; secret: string } | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function start(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (password !== confirm) return setError("The two passwords do not match.");
    setBusy(true);
    const r = await post({ step: "start", token, email, password });
    setBusy(false);
    if (!r.ok || !r.qr || !r.secret) return setError(r.error);
    setPassword("");
    setConfirm("");
    setQr({ img: r.qr, secret: r.secret });
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const r = await post({ step: "verify", code });
    if (!r.ok) {
      setBusy(false);
      setCode("");
      return setError(r.error);
    }
    router.replace("/admin");
    router.refresh();
  }

  if (qr) {
    return (
      <form onSubmit={verify} className="space-y-5">
        <ol className="space-y-2 text-[15px] text-foreground/75">
          <li>1. Open Google Authenticator, Microsoft Authenticator or Authy on your phone.</li>
          <li>2. Tap “+” and scan this QR code.</li>
          <li>3. Enter the 6-digit code it shows.</li>
        </ol>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={qr.img} alt="QR code to add RDX Admin to your authenticator app" width={240} height={240} className="mx-auto rounded-xl border border-border-light" />
        <details className="rounded-xl bg-paper px-4 py-3 text-[13px]">
          <summary className="cursor-pointer font-semibold">Can&rsquo;t scan? Enter this key instead</summary>
          <code className="mt-2 block break-all font-mono text-[14px]">{qr.secret.replace(/(.{4})/g, "$1 ").trim()}</code>
        </details>
        <div>
          <label htmlFor="code" className={labelClass}>6-digit code</label>
          <input id="code" inputMode="numeric" autoComplete="one-time-code" maxLength={7} required autoFocus value={code} onChange={(e) => setCode(e.target.value.replace(/[^\d ]/g, ""))} className={`${inputClass} text-center font-mono text-2xl tracking-[0.4em]`} />
        </div>
        {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-700">{error}</p>}
        <button type="submit" disabled={busy} className={buttonClass}>{busy ? "Verifying…" : "Finish setup"}</button>
      </form>
    );
  }

  return (
    <form onSubmit={start} className="space-y-5">
      <div>
        <label htmlFor="token" className={labelClass}>Setup token</label>
        <input id="token" required value={token} onChange={(e) => setToken(e.target.value)} className={`${inputClass} font-mono text-[14px]`} autoComplete="off" />
        <p className="mt-1.5 text-[13px] text-foreground/65">Open the website folder → data → ADMIN-SETUP-TOKEN.txt and copy the text inside.</p>
      </div>
      <div>
        <label htmlFor="email" className={labelClass}>Your email</label>
        <input id="email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
      </div>
      <div>
        <label htmlFor="password" className={labelClass}>Password</label>
        <input id="password" type="password" autoComplete="new-password" required minLength={12} value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />
        <p className="mt-1.5 text-[13px] text-foreground/65">At least 12 characters with upper and lower case, a number and a symbol.</p>
      </div>
      <div>
        <label htmlFor="confirm" className={labelClass}>Confirm password</label>
        <input id="confirm" type="password" autoComplete="new-password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} className={inputClass} />
      </div>
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-700">{error}</p>}
      <button type="submit" disabled={busy} className={buttonClass}>{busy ? "Saving…" : "Continue"}</button>
    </form>
  );
}
