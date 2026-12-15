// Shown instantly while a page loads, so every click feels immediate.
const bar = "animate-pulse rounded-xl bg-slate-200/70";
export default function Loading() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Loading">
      <div className="grid gap-3 sm:grid-cols-4">{[0, 1, 2, 3].map((i) => <div key={i} className={`${bar} h-[84px]`} />)}</div>
      <div className={`${bar} h-6 w-48`} />
      {[0, 1, 2].map((i) => <div key={i} className={`${bar} h-28`} />)}
    </div>
  );
}
