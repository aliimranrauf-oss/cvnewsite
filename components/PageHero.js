export default function PageHero({ eyebrow, title, children }) {
  return (
    <section className="hero-bg relative overflow-hidden border-b border-line">
      <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-12 sm:pb-16 sm:pt-16 lg:pt-20">
        {eyebrow && <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-emerald">{eyebrow}</p>}
        <h1 className="max-w-3xl text-balance font-serif text-4xl leading-[1.08] tracking-tight sm:text-6xl">{title}</h1>
        {children}
      </div>
    </section>
  );
}
