"use client";
import { useRef } from "react";

export default function ScrollRow({ children }) {
  const row = useRef(null);
  const move = (dir) => row.current?.scrollBy({ left: dir * 300, behavior: "smooth" });
  const btn = "shrink-0 rounded-full border border-line bg-white px-3 py-2 text-lg font-bold leading-none hover:bg-mint active:scale-95";
  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={() => move(-1)} aria-label="Scroll left" className={btn}>‹</button>
      <div ref={row} className="no-scrollbar flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1">{children}</div>
      <button type="button" onClick={() => move(1)} aria-label="Scroll right" className={btn}>›</button>
    </div>
  );
}
