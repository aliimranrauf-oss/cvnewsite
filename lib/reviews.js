import { dbSelect, TABLES } from "./supabase";

export const REVIEW_SERVICES = [
  "CV & Cover Letter",
  "LinkedIn Profile",
  "Complete Package",
  "Academic CV",
  "Biography",
  "Other",
];

const FLAGS = {
  "united arab emirates": "🇦🇪", uae: "🇦🇪", "saudi arabia": "🇸🇦", ksa: "🇸🇦", qatar: "🇶🇦", kuwait: "🇰🇼",
  bahrain: "🇧🇭", oman: "🇴🇲", pakistan: "🇵🇰", india: "🇮🇳", egypt: "🇪🇬", jordan: "🇯🇴", lebanon: "🇱🇧",
  philippines: "🇵🇭", "united kingdom": "🇬🇧", uk: "🇬🇧", "united states": "🇺🇸", usa: "🇺🇸", us: "🇺🇸",
  canada: "🇨🇦", australia: "🇦🇺",
};
export const flagFor = (country = "") => FLAGS[country.trim().toLowerCase()] || "";

const COLS = "id,name,company,country,rating,review,avatar_url,service,created_at";

// Only approved reviews, and only the public columns. order_number and contact
// are private and are never selected. Real reviews only: nothing is invented, so
// this returns [] until you approve your first one in Supabase.
export async function getApprovedReviews() {
  const rows = await dbSelect(
    TABLES.reviews,
    `select=${COLS}&status=eq.approved&order=pinned.desc,created_at.desc`,
    60
  );
  return rows || [];
}

export function aggregateRatingFrom(reviews) {
  if (!reviews.length) return null;
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  return { "@type": "AggregateRating", ratingValue: Number(avg.toFixed(1)), reviewCount: reviews.length, bestRating: 5, worstRating: 1 };
}

export const reviewsJsonLd = (reviews) =>
  reviews.slice(0, 20).map((r) => ({
    "@type": "Review",
    author: { "@type": "Person", name: r.name },
    datePublished: r.created_at.slice(0, 10),
    reviewBody: r.review,
    reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 },
  }));
