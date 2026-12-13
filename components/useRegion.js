"use client";
import { useEffect, useState } from "react";
import { REGIONS, DEFAULT_REGION, guessRegion } from "../lib/voice";

const KEY = "ai-region";
const EVT = "ai-region-change";

// Shared region (currency) choice. Starts as the UK so the server and browser match, then
// switches to the saved choice or a guess from the visitor's time zone.
export default function useRegion() {
  const [region, setRegion] = useState(DEFAULT_REGION);
  useEffect(() => {
    let saved = null;
    try { saved = localStorage.getItem(KEY); } catch {}
    setRegion(REGIONS[saved] ? saved : guessRegion());
    const on = (e) => setRegion(e.detail);
    window.addEventListener(EVT, on);
    return () => window.removeEventListener(EVT, on);
  }, []);
  const choose = (id) => {
    if (!REGIONS[id]) return;
    setRegion(id);
    try { localStorage.setItem(KEY, id); } catch {}
    window.dispatchEvent(new CustomEvent(EVT, { detail: id }));
  };
  return [region, choose];
}
