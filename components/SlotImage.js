"use client";
import { useEffect, useRef, useState } from "react";

// Shows /public/images/<name> if the file exists, otherwise the placeholder passed as `fallback`.
export default function SlotImage({ src, alt = "", fallback = null, extra = null, ...rest }) {
  const [ok, setOk] = useState(true);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setOk(false); // failed before hydration
  }, []);
  if (!ok) return fallback;
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={ref} src={src} alt={alt} onError={() => setOk(false)} {...rest} />
      {extra}
    </>
  );
}
