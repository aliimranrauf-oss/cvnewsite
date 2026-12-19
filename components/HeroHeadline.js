"use client";
import { useEffect, useState } from "react";

// Typing headline. Prefix types once, then the last word types, pauses, deletes and swaps.
// Layout never shifts (an invisible copy of the longest version reserves the space),
// the full headline is always available to search engines and screen readers,
// and people who prefer reduced motion simply see the finished headline.
const PREFIX = "Professional Services for ";
const WORDS = ["Freelancers.", "Professionals.", "Businesses.", "Job Seekers."];
const LONGEST = WORDS.reduce((a, b) => (b.length > a.length ? b : a));

export default function HeroHeadline() {
  const [p, setP] = useState(0); // characters of PREFIX shown
  const [w, setW] = useState(0); // characters of current word shown
  const [wi, setWi] = useState(0); // current word index
  const [phase, setPhase] = useState("prefix");
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      setP(PREFIX.length);
      setW(WORDS[0].length);
    }
  }, []);

  useEffect(() => {
    if (still) return;
    const word = WORDS[wi];
    let t;
    if (phase === "prefix") {
      t = setTimeout(() => (p < PREFIX.length ? setP(p + 1) : setPhase("type")), p === 0 ? 500 : 55);
    } else if (phase === "type") {
      t = setTimeout(() => (w < word.length ? setW(w + 1) : setPhase("hold")), 95);
    } else if (phase === "hold") {
      t = setTimeout(() => setPhase("erase"), 2300);
    } else if (phase === "erase") {
      t = setTimeout(() => {
        if (w > 0) setW(w - 1);
        else { setWi((wi + 1) % WORDS.length); setPhase("type"); }
      }, w > 0 ? 45 : 300);
    }
    return () => clearTimeout(t);
  }, [phase, p, w, wi, still]);

  const typingDone = still;
  return (
    <h1 className="mt-5 text-balance text-[2.5rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
      <span className="sr-only">Professional Services for Freelancers, Professionals and Businesses.</span>
      <span aria-hidden className="grid">
        {/* Invisible copy reserves the final size; shown instead of the typing if JavaScript is off */}
        <span className="hh-ghost invisible [grid-area:1/1]">{PREFIX}<span>{LONGEST}</span></span>
        <span className="hh-typed [grid-area:1/1]">
          {PREFIX.slice(0, p)}
          <span className="text-sky">{WORDS[wi].slice(0, w)}</span>
          <span className={`ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] rounded-sm bg-sky ${typingDone ? "opacity-0" : "hh-caret"}`} />
        </span>
      </span>
      <noscript><style>{".hh-ghost{visibility:visible!important}.hh-typed{display:none}"}</style></noscript>
    </h1>
  );
}
