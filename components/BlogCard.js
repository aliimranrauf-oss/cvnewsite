import Link from "next/link";
import { fmtDate } from "../lib/format";

export function PostCover({ post, className = "" }) {
  if (post.image_url) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={post.image_url} alt="" loading="lazy" decoding="async" className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${className}`} />;
  }
  return (
    <div aria-hidden className={`relative grid h-full w-full place-items-end overflow-hidden bg-emerald p-5 ${className}`}>
      <div className="dot-grid absolute inset-0 opacity-30 [filter:invert(1)]" />
      <span className="relative font-serif text-2xl leading-tight text-white/90">{post.category || "Guide"}</span>
    </div>
  );
}

export default function BlogCard({ post, priority = false }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-lg">
      <Link href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden className="block aspect-[16/9] overflow-hidden bg-mint">
        <PostCover post={post} />
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="rounded-full bg-mint px-2.5 py-1 text-[11px] font-semibold text-emerald">{post.category || "Guide"}</span>
          <time dateTime={post.published_at} className="text-xs text-ink/55">{fmtDate(post.published_at)}</time>
        </div>
        <h3 className="font-serif text-2xl leading-snug">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 hover:text-emerald">{post.title}</Link>
        </h3>
        {post.excerpt && <p className="mt-2 line-clamp-3 flex-1 leading-relaxed text-ink/70">{post.excerpt}</p>}
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald transition-all group-hover:gap-2.5">Read article <span aria-hidden>→</span></span>
      </div>
    </article>
  );
}
