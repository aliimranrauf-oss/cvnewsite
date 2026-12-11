import { notFound } from "next/navigation";
import ContentPage, { pageMeta } from "../../../components/ContentPage";
import { services } from "../../../lib/content";

export const dynamicParams = false;
export const generateStaticParams = () => services.filter((p) => !p.custom).map((p) => ({ slug: p.slug }));
const find = (slug) => services.find((p) => p.slug === slug && !p.custom);

export async function generateMetadata({ params }) {
  const p = find((await params).slug);
  return p ? pageMeta(p) : {};
}
export default async function Page({ params }) {
  const p = find((await params).slug);
  if (!p) notFound();
  return <ContentPage page={p} />;
}
