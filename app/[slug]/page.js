import { notFound } from "next/navigation";

// Gulf landing pages were removed when the site moved to the UK market.
// This file can be deleted from the repo; it only returns 404 for unknown paths.
export const dynamicParams = false;
export const generateStaticParams = () => [];
export default function Page() {
  notFound();
}
