"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { buttonClass, inputClass, labelClass } from "./AuthCard";

async function post(url: string, body: object) {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  return { ok: res.ok && data.ok === true, error: data.error ?? "Something went wrong. Try again." };
}

/** Step 1: email + password. Step 2: 6-digit code from the authenticator app. */
export function LoginForm() {
  const router = useRouter();
  const [step, setStep] = useState<"password" | "code">("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submitPassword(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const r = await post("/api/admin/login", { step: "password", email, password });
    setBusy(false);
    if (!r.ok) return setError(r.error);
    setPassword("");
    setStep("code");
  }

  async function submitCode(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const r = await post("/api/admin/login", { step: "code", code });
    if (!r.ok) {
      setBusy(false);
      setCode("");
      if (/expired/i.test(r.error)) setStep("password");
      return setError(r.error);
    }
    router.replace("/admin");
    router.refresh();
  }

  return step === "password" ? (
    <form onSubmit={submitPassword} className="space-y-5">
      <div>
        <label htmlFor="email" className={labelClass}>Email</label>
        <input id="email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
      </div>
      <div>
        <label htmlFor="password" className={labelClass}>Password</label>
        <input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />
      </div>
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-700">{error}</p>}
      <button type="submit" disabled={busy} className={buttonClass}>{busy ? "Checking…" : "Continue"}</button>
    </form>
  ) : (
    <form onSubmit={submitCode} className="space-y-5">
      <div>
        <label htmlFor="code" className={labelClass}>Authenticator code</label>
        <input
          id="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9 ]{6,7}"
          maxLength={7}
          required
          autoFocus
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/[^\d ]/g, ""))}
          className={`${inputClass} text-center font-mono text-2xl tracking-[0.4em]`}
        />
        <p className="mt-2 text-[13px] text-foreground/55">Open your authenticator app and enter the 6-digit code for RDX Admin.</p>
      </div>
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-700">{error}</p>}
      <button type="submit" disabled={busy} className={buttonClass}>{busy ? "Verifying…" : "Sign in"}</button>
      <button type="button" onClick={() => { setStep("password"); setError(""); }} className="w-full text-[14px] font-medium text-foreground/60 hover:text-foreground">
        Back
      </button>
    </form>
  );
}
