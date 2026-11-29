import { site } from "../lib/site";
import { allPages } from "../lib/content";
import { getPosts } from "../lib/blog";

export default async function sitemap() {
  const now = new Date();
  const fixed = ["", "/services", "/ats-checker", "/prices", "/blog", "/reviews", "/about", "/contact", "/privacy", "/terms", "/refund", "/disclaimer"];
  const posts = await getPosts();
  const postUrls = posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.updated_at || p.published_at) }));
  return [...postUrls, ...fixed.map((p) => ({ url: `${site.url}${p}`, lastModified: now })), ...allPages.map((p) => ({ url: `${site.url}${p.path}`, lastModified: now }))];
}
