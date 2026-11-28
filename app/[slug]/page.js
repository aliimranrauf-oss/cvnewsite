import { notFound } from "next/navigation";
import ContentPage, { pageMeta } from "../../components/ContentPage";
import { landing } from "../../lib/content";

export const dynamicParams = false;
export const generateStaticParams = () => landing.map((p) => ({ slug: p.slug }));
const find = (slug) => landing.find((p) => p.slug === slug);

export async function generateMetadata({ params }) {
  const p = find((await params).slug);
  return p ? pageMeta(p) : {};
}
export default async function Page({ params }) {
  const p = find((await params).slug);
  if (!p) notFound();
  return <ContentPage page={p} />;
}
