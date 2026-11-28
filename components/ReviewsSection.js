import Button from "./Button";
import ReviewsCarousel from "./ReviewsCarousel";
import { StarRating } from "./ReviewCard";
import { getApprovedReviews } from "../lib/reviews";

// Home page block. Renders nothing until at least one review is approved, so
// the page never shows an empty section or made-up testimonials.
export default async function ReviewsSection() {
  const reviews = await getApprovedReviews();
  if (!reviews.length) return null;
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;

  return (
    <section id="reviews" className="scroll-mt-20 border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <div className="mb-10 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">What clients say.</h2>
            <div className="mt-4 flex items-center gap-3 text-sm text-ink/70">
              <StarRating rating={Math.round(avg)} size="h-5 w-5" />
              <span><strong className="font-semibold text-ink">{avg.toFixed(1)}</strong> from {reviews.length} {reviews.length === 1 ? "review" : "reviews"}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/reviews" variant="outline">Read all reviews</Button>
            <Button href="/reviews#leave-a-review">Leave a review</Button>
          </div>
        </div>
        <ReviewsCarousel reviews={reviews.slice(0, 9)} />
      </div>
    </section>
  );
}
