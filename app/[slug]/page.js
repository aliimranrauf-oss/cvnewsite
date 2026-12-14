import { notFound } from "next/navigation";
import NichePage from "../../components/NichePage";
import { niches } from "../../lib/voice";

// Industry landing pages for the AI receptionist and chatbot (data in lib/voice.js).
// Any other path returns 404.
export const dynamicParams = false;
export const generateStaticParams = () => niches.map((n) => ({ slug: n.slug }));
const find = (slug) => niches.find((n) => n.slug === slug);

export async function generateMetadata({ params }) {
  const n = find((await params).slug);
  if (!n) return {};
  return {
    title: n.metaTitle,
    description: n.metaDesc,
    alternates: { canonical: n.path },
    openGraph: { title: n.metaTitle, description: n.metaDesc, url: n.path, type: "website" },
  };
}

export default async function Page({ params }) {
  const n = find((await params).slug);
  if (!n) notFound();
  return <NichePage n={n} />;
}
