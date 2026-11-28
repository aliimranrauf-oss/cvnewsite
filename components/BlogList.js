"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import BlogCard, { PostCover } from "./BlogCard";
import { fmtDate } from "../lib/format";

export default function BlogList({ posts }) {
  const cats = useMemo(() => ["All", ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean)))], [posts]);
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? posts : posts.filter((p) => p.category === cat);
  const featured = cat === "All" && shown.length > 2 ? shown[0] : null;
  const rest = featured ? shown.slice(1) : shown;

  return (
    <div>
      {cats.length > 2 && (
        <div className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by topic">
          {cats.map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={c === cat}
              className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${c === cat ? "border-emerald bg-emerald text-white" : "border-line bg-white text-ink/70 hover:border-emerald hover:text-emerald"}`}>
              {c}
            </button>
          ))}
        </div>
      )}

      {featured && (
        <article className="group relative mb-6 grid overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-lg lg:grid-cols-2">
          <Link href={`/blog/${featured.slug}`} tabIndex={-1} aria-hidden className="block aspect-[16/9] overflow-hidden bg-mint lg:aspect-auto lg:min-h-[320px]"><PostCover post={featured} /></Link>
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="rounded-full bg-mint px-2.5 py-1 text-[11px] font-semibold text-emerald">{featured.category || "Guide"}</span>
              <time dateTime={featured.published_at} className="text-xs text-ink/55">{fmtDate(featured.published_at)}</time>
            </div>
            <h2 className="font-serif text-3xl leading-tight sm:text-4xl"><Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0 hover:text-emerald">{featured.title}</Link></h2>
            {featured.excerpt && <p className="mt-3 leading-relaxed text-ink/70">{featured.excerpt}</p>}
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald">Read article <span aria-hidden>→</span></span>
          </div>
        </article>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p, i) => <BlogCard key={p.id} post={p} priority={i < 3} />)}
      </div>
      {shown.length === 0 && <p className="py-16 text-center text-ink/60">No posts in this topic yet.</p>}
    </div>
  );
}
