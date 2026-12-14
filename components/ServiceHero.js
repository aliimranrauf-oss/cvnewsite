import SlotImage from "./SlotImage";
import { ServiceIcon } from "./Icons";

// Hero used on every service page: blue gradient, text on the left, image on the right.
// Image: upload /public/images/heroes/<image>.webp (1200 x 1500 px, 4:5). If the file is missing,
// a soft artwork placeholder is shown instead, so nothing looks broken.
export default function ServiceHero({ image, icon, eyebrow, title, intro, children, note }) {
  const fallback = (
    <div aria-hidden className="relative mx-auto hidden h-72 w-72 place-items-center lg:absolute lg:bottom-16 lg:right-8 lg:grid lg:h-80 lg:w-80">
      <span className="absolute inset-0 rounded-full bg-sky/20 blur-3xl" />
      <span className="orbit absolute inset-4 rounded-full" />
      <span className="glass relative grid h-28 w-28 place-items-center rounded-3xl text-sky"><ServiceIcon slug={icon} className="h-14 w-14" /></span>
    </div>
  );
  return (
    <section className="hero-dark relative overflow-hidden text-white">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-10 hidden h-80 w-80 rounded-full bg-sky/15 blur-3xl lg:block" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-5 pt-12 sm:pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pt-16">
        <div className="relative z-10 pb-6 lg:pb-16">
          {eyebrow && <p className="glass inline-block rounded-full px-4 py-1.5 text-xs font-medium sm:text-sm">{eyebrow}</p>}
          <h1 className="mt-5 max-w-3xl text-balance font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>
          {note && <p className="mt-6 text-sm text-white/70">{note}</p>}
        </div>
        <div className="relative lg:min-h-[480px]">
          <SlotImage
            src={`/images/heroes/${image}.webp`}
            alt=""
            width={1200}
            height={1500}
            fetchPriority="high"
            className="hero-photo mx-auto block h-auto max-h-[320px] w-auto max-w-full object-contain object-bottom sm:max-h-[380px] lg:absolute lg:bottom-0 lg:right-0 lg:mx-0 lg:h-full lg:max-h-none lg:max-w-none"
            fallback={fallback}
          />
        </div>
      </div>
    </section>
  );
}
