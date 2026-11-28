import { flagFor } from "../lib/reviews";
import { fmtDate } from "../lib/format";

const initials = (n) => n.split(" ").map((p) => p[0]).filter(Boolean).slice(0, 2).join("").toUpperCase();

export function StarRating({ rating, size = "h-4 w-4" }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden className={size} fill={i < rating ? "#b8893b" : "none"} stroke={i < rating ? "#b8893b" : "#c9d1ca"} strokeWidth="1.5">
          <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.8L12 3.5z" strokeLinejoin="round" />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewCard({ review: r }) {
  const flag = flagFor(r.country);
  return (
    <figure className="flex h-full flex-col rounded-3xl border border-line bg-white p-6">
      <div className="flex items-center justify-between gap-3">
        <StarRating rating={r.rating} />
        {r.service && <span className="rounded-full bg-mint px-2.5 py-1 text-[11px] font-semibold text-emerald">{r.service}</span>}
      </div>
      <blockquote className="mt-4 flex-1 leading-relaxed text-ink/85">&ldquo;{r.review}&rdquo;</blockquote>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
        {r.avatar_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={r.avatar_url} alt="" loading="lazy" className="h-10 w-10 shrink-0 rounded-full object-cover" />
        ) : (
          <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald text-xs font-semibold text-white">{initials(r.name)}</span>
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{r.name}</p>
          <p className="truncate text-xs text-ink/60">
            {flag && <span aria-hidden>{flag} </span>}
            {r.company ? `${r.company}, ` : ""}{r.country} · {fmtDate(r.created_at)}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
