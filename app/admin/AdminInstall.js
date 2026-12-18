"use client";
// Registers the admin service worker and shows a small "Install app" banner.
// Android/Desktop Chrome: real install button. iPhone/iPad Safari: short Add to Home Screen guide.
// Hidden when already installed, and after "Not now" for 14 days.
import { useEffect, useState } from "react";

const KEY = "or_admin_install_dismissed";
const DAYS = 14;

const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

function dismissedRecently() {
  try { return Date.now() - Number(localStorage.getItem(KEY) || 0) < DAYS * 864e5; } catch { return false; }
}

export default function AdminInstall() {
  const [mode, setMode] = useState(null); // "android" | "ios" | null
  const [evt, setEvt] = useState(null);

  useEffect(() => {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/admin/sw.js", { scope: "/admin/" }).catch(() => {});
    if (isStandalone() || dismissedRecently()) return;

    const onPrompt = (e) => { e.preventDefault(); setEvt(e); setMode("android"); };
    const onInstalled = () => { setMode(null); setEvt(null); };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    if (isIOS()) setMode("ios");
    return () => { window.removeEventListener("beforeinstallprompt", onPrompt); window.removeEventListener("appinstalled", onInstalled); };
  }, []);

  const dismiss = () => { try { localStorage.setItem(KEY, String(Date.now())); } catch {} setMode(null); };
  const install = async () => {
    if (!evt) return;
    evt.prompt();
    await evt.userChoice.catch(() => {});
    setEvt(null); setMode(null);
  };

  if (!mode) return null;
  return (
    <div role="dialog" aria-label="Install app" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-md rounded-2xl border border-line bg-white p-4 shadow-2xl" style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}>
      <div className="flex items-start gap-3">
        <img src="/admin-icons/icon-192.png" alt="" width="44" height="44" className="h-11 w-11 rounded-xl" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-ink">Install Oxford Resume Admin</p>
          {mode === "android" ? (
            <p className="mt-0.5 text-xs text-ink/60">Open the sales dashboard like an app from your home screen.</p>
          ) : (
            <p className="mt-0.5 text-xs text-ink/60">Tap the <b>Share</b> button in Safari, then choose <b>Add to Home Screen</b>.</p>
          )}
          <div className="mt-3 flex gap-2">
            {mode === "android" && <button type="button" onClick={install} className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white">Install</button>}
            <button type="button" onClick={dismiss} className="rounded-xl border border-line px-4 py-2 text-sm font-semibold text-ink/70">{mode === "android" ? "Not now" : "Got it"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
