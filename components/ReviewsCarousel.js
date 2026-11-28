"use client";
import { useEffect, useRef, useState } from "react";
import ReviewCard from "./ReviewCard";

// Mobile: native swipe with scroll-snap (peeking next card). Desktop: 2-3 cards
// visible with arrow buttons that appear only when there is more to scroll to.
export default function ReviewsCarousel({ reviews }) {
  const track = useRef(null);
  const [can, setCan] = useState({ prev: false, next: false });

  const measure = () => {
    const el = track.current;
    if (!el) return;
    setCan({ prev: el.scrollLeft > 4, next: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  };
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [reviews.length]);

  const go = (dir) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.9, behavior: "smooth" });
  const arrow = "hidden h-11 w-11 place-items-center rounded-full border border-ink/20 transition-colors hover:border-emerald hover:text-emerald disabled:pointer-events-none disabled:opacity-30 md:grid";

  return (
    <div>
      <div
        ref={track}
        onScroll={measure}
        tabIndex={0}
        role="region"
        aria-label="Client reviews, scroll sideways"
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 lg:mx-0 lg:scroll-px-0 lg:px-0"
      >
        {reviews.map((r) => (
          <div key={r.id} className="w-[86%] shrink-0 snap-start sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]">
            <ReviewCard review={r} />
          </div>
        ))}
      </div>
      {(can.prev || can.next) && (
        <div className="mt-5 hidden justify-end gap-2 md:flex">
          <button type="button" aria-label="Previous reviews" disabled={!can.prev} onClick={() => go(-1)} className={arrow}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden><path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" aria-label="Next reviews" disabled={!can.next} onClick={() => go(1)} className={arrow}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}
