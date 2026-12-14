import SlotImage from "./SlotImage";
import { ServiceIcon } from "./Icons";

// Hero used on every service page: blue gradient, text on one side, image card on the other.
// Image: upload /public/images/heroes/<image>.webp (1200 x 1500 px, 4:5). If the file is missing,
// a soft artwork placeholder is shown on desktop (nothing on phones), so nothing looks broken.
// Phones: image on top, then the text. Desktop: text left, image right, both centred vertically.
export default function ServiceHero({ image, icon, eyebrow, title, intro, children, note }) {
  const fallback = (
    <div aria-hidden className="relative mx-auto hidden aspect-[4/5] w-full max-w-[400px] place-items-center overflow-hidden rounded-3xl border border-white/15 bg-white/5 lg:ml-auto lg:grid">
      <span className="absolute inset-0 bg-gradient-to-br from-sky/25 via-transparent to-brand/30" />
      <span className="orbit absolute h-56 w-56 rounded-full" />
      <span className="glass relative grid h-24 w-24 place-items-center rounded-3xl text-sky"><ServiceIcon slug={icon} className="h-12 w-12" /></span>
    </div>
  );
  return (
    <section className="hero-dark relative overflow-hidden text-white">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-1/2 hidden h-96 w-96 -translate-y-1/2 rounded-full bg-sky/15 blur-3xl lg:block" />
      <div className="relative mx-auto grid max-w-6xl items-center px-5 pb-12 pt-8 sm:pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:py-16">
        {/* Image: first on phones, right column on desktop */}
        <div className="order-first mb-8 lg:order-last lg:mb-0">
          <SlotImage
            src={`/images/heroes/${image}.webp`}
            alt=""
            width={1200}
            height={1500}
            fetchPriority="high"
            className="mx-auto block aspect-[4/5] w-full max-w-[260px] rounded-3xl border border-white/15 object-cover shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] ring-1 ring-sky/20 sm:max-w-[320px] lg:ml-auto lg:mr-0 lg:max-w-[400px]"
            fallback={fallback}
          />
        </div>

        <div className="relative z-10 order-last lg:order-first">
          {eyebrow && <p className="glass inline-block rounded-full px-4 py-1.5 text-xs font-medium sm:text-sm">{eyebrow}</p>}
          <h1 className="mt-5 max-w-3xl text-balance font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>
          {note && <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/70">{note}</p>}
        </div>
      </div>
    </section>
  );
}
