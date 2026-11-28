import PageHero from "../../components/PageHero";
import ReviewCard, { StarRating } from "../../components/ReviewCard";
import ReviewForm from "../../components/ReviewForm";
import Button, { WhatsAppIcon } from "../../components/Button";
import { JsonLd } from "../../components/ContentPage";
import { getApprovedReviews, aggregateRatingFrom, reviewsJsonLd } from "../../lib/reviews";
import { site, wa } from "../../lib/site";

export const metadata = {
  title: "Client reviews",
  description: "Read what clients say about our ATS CV writing, LinkedIn optimisation and AI portfolio websites, and leave your own review.",
  alternates: { canonical: "/reviews" },
  openGraph: { title: "Client reviews", url: "/reviews", type: "website" },
};

// New approved reviews show up within a minute, no redeploy needed.
export const revalidate = 60;

export default async function Page() {
  const reviews = await getApprovedReviews();
  const agg = aggregateRatingFrom(reviews);

  const ld = [
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Client reviews", item: `${site.url}/reviews` },
      ],
    },
    ...(agg ? [{ "@context": "https://schema.org", "@type": "ProfessionalService", name: site.name, url: site.url, aggregateRating: agg, review: reviewsJsonLd(reviews) }] : []),
  ];

  return (
    <main>
      <JsonLd data={ld} />
      <PageHero eyebrow="Client reviews" title="What clients say about working with us">
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">Honest feedback from professionals who applied to employers in the UAE, Saudi Arabia and beyond.</p>
        {agg && (
          <div className="mt-7 flex items-center gap-3">
            <span className="font-serif text-5xl leading-none">{agg.ratingValue.toFixed(1)}</span>
            <div>
              <StarRating rating={Math.round(agg.ratingValue)} size="h-5 w-5" />
              <p className="mt-1 text-sm text-ink/65">from {agg.reviewCount} {agg.reviewCount === 1 ? "review" : "reviews"}</p>
            </div>
          </div>
        )}
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        {reviews.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
          </div>
        ) : (
          <div className="mx-auto max-w-xl rounded-3xl border border-line bg-white p-8 text-center">
            <h2 className="font-serif text-3xl">Reviews are coming soon.</h2>
            <p className="mt-3 leading-relaxed text-ink/70">We only publish feedback from real clients, so this page fills up as projects finish. Want to be one of the first? Send us your CV and we will tell you what we would change.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button href="/ats-checker">Check your CV free</Button>
              <Button href={wa("Hi, I want a free CV review.")} variant="outline"><WhatsAppIcon /> Talk to us</Button>
            </div>
          </div>
        )}
      </section>

      <section id="leave-a-review" className="scroll-mt-20 border-t border-line bg-white">
        <div className="mx-auto max-w-2xl px-5 py-14 sm:py-20">
          <h2 className="font-serif text-3xl sm:text-4xl">Worked with us? Leave a review.</h2>
          <p className="mt-3 leading-relaxed text-ink/70">Reviews are checked against your order before they go live, to keep this page genuine.</p>
          <div className="mt-8 rounded-3xl border border-line bg-paper p-5 sm:p-8">
            <ReviewForm />
          </div>
        </div>
      </section>
    </main>
  );
}
