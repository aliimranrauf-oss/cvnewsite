import { site } from "../lib/site";
import { allPages } from "../lib/content";

export default function sitemap() {
  const now = new Date();
  const fixed = ["", "/services", "/ats-checker", "/about", "/contact", "/privacy", "/terms", "/refund"];
  return [...fixed.map((p) => ({ url: `${site.url}${p}`, lastModified: now })), ...allPages.map((p) => ({ url: `${site.url}${p.path}`, lastModified: now }))];
}
