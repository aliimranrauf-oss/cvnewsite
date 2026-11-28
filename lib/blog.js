import { dbSelect, TABLES } from "./supabase";
import { starterPosts } from "./blog-starter";

const LIST_COLS = "id,slug,title,excerpt,category,published_at,updated_at,image_url,author_name";

// Live posts come from Supabase (table blogs, is_live = true). If Supabase is
// not configured, errors, or has no live posts yet, the starter posts in
// lib/blog-starter.js are shown so the blog is never empty.
export async function getPosts() {
  const rows = await dbSelect(TABLES.blogs, `select=${LIST_COLS}&is_live=eq.true&lang=eq.en&order=published_at.desc`);
  if (rows && rows.length) return rows;
  return starterPosts.map(({ content, ...meta }) => meta);
}

export async function getPost(slug) {
  const rows = await dbSelect(
    TABLES.blogs,
    `select=*&slug=eq.${encodeURIComponent(slug)}&is_live=eq.true&lang=eq.en&limit=1`
  );
  if (rows && rows.length) return rows[0];
  // Only fall back to starters when the database has no live posts at all.
  const any = await dbSelect(TABLES.blogs, "select=id&is_live=eq.true&limit=1");
  if (any && any.length) return null;
  return starterPosts.find((p) => p.slug === slug) || null;
}
