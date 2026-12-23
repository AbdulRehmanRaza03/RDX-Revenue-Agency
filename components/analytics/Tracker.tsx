"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Sends a page-view beacon on every route change and the time spent when the
 * visitor leaves. Stores nothing on the visitor's device: no cookies, no
 * localStorage, no sessionStorage. The session id lives only in memory for
 * the current tab and is gone on reload. Admin pages are never tracked.
 */
let memorySessionId: string | null = null;

export function sessionId(): string {
  if (!memorySessionId) {
    try {
      memorySessionId = crypto.randomUUID().replace(/-/g, "");
    } catch {
      memorySessionId = Math.random().toString(36).slice(2) + Date.now().toString(36);
    }
  }
  return memorySessionId;
}

function send(data: Record<string, unknown>) {
  const body = JSON.stringify(data);
  try {
    if (navigator.sendBeacon?.("/api/collect", new Blob([body], { type: "application/json" }))) return;
  } catch {
    // fall through to fetch
  }
  fetch("/api/collect", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } }).catch(
    () => undefined
  );
}

export function Tracker() {
  const pathname = usePathname();
  const started = useRef<{ path: string; at: number } | null>(null);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    if (navigator.doNotTrack === "1") return;
    const sid = sessionId();

    const prev = started.current;
    if (prev && prev.path !== pathname) {
      send({ type: "leave", sid, path: prev.path, duration: Date.now() - prev.at });
    }
    started.current = { path: pathname, at: Date.now() };

    const params = new URLSearchParams(window.location.search);
    send({
      type: "pageview",
      sid,
      path: pathname,
      title: document.title,
      referrer: document.referrer,
      utm_source: params.get("utm_source"),
      utm_medium: params.get("utm_medium"),
      utm_campaign: params.get("utm_campaign"),
      screen: `${window.screen.width}x${window.screen.height}`,
      lang: navigator.language,
    });
  }, [pathname]);

  useEffect(() => {
    function onHide() {
      const cur = started.current;
      if (!cur || document.visibilityState !== "hidden") return;
      send({ type: "leave", sid: sessionId(), path: cur.path, duration: Date.now() - cur.at });
    }
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, []);

  // Track clicks on booking, email and phone links as events.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a || window.location.pathname.startsWith("/admin")) return;
      const href = a.getAttribute("href") ?? "";
      let name = "";
      if (href.startsWith("mailto:")) name = "email_click";
      else if (href.startsWith("tel:")) name = "phone_click";
      else if (/calendly|cal\.com|book/i.test(href)) name = "booking_click";
      else if (/^\/contact/.test(href)) name = "contact_cta_click";
      if (!name) return;
      send({ type: "event", sid: sessionId(), path: window.location.pathname, name, detail: (a.textContent ?? "").trim().slice(0, 80) });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
