import Link from "next/link";
import { notFound } from "next/navigation";
import Button, { WhatsAppIcon } from "../../../components/Button";
import BlogCard, { PostCover } from "../../../components/BlogCard";
import { JsonLd } from "../../../components/ContentPage";
import { getPost, getPosts } from "../../../lib/blog";
import { fmtDate, readingTime } from "../../../lib/format";
import { site, wa } from "../../../lib/site";

export const revalidate = 300;

// Pre-render known posts; anything published later renders on first visit.
export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const post = await getPost((await params).slug);
  if (!post) return { title: "Post not found" };
  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt || "",
    alternates: { canonical: url },
    openGraph: {
      title: post.title, description: post.excerpt || "", url, type: "article",
      publishedTime: post.published_at, modifiedTime: post.updated_at || post.published_at,
      ...(post.image_url ? { images: [{ url: post.image_url }] } : {}),
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt || "" },
  };
}

// Editors can put {{IMAGE_2}} / {{IMAGE_3}} inside content and fill image_url_2 / _3.
// If the token is missing, the image is appended so it is never silently lost.
function withImages(post) {
  let html = post.content || "<p>No content available.</p>";
  const fig = (u) => `<figure><img class="post-img" src="${u}" alt="${String(post.title).replace(/"/g, "&quot;")}" loading="lazy" /></figure>`;
  for (const [n, url] of [[2, post.image_url_2], [3, post.image_url_3]]) {
    const token = `{{IMAGE_${n}}}`;
    html = url ? (html.includes(token) ? html.replaceAll(token, fig(url)) : html + fig(url)) : html.replaceAll(token, "");
  }
  return html;
}

export default async function Page({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const url = `${site.url}/blog/${post.slug}`;
  const related = (await getPosts()).filter((p) => p.slug !== post.slug).slice(0, 2);
  const author = post.author_name || `${site.name} Team`;
  const mins = readingTime(post.content);
  const share = `https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`;

  const ld = [
    {
      "@context": "https://schema.org", "@type": "BlogPosting", mainEntityOfPage: { "@type": "WebPage", "@id": url },
      headline: post.title, description: post.excerpt || "", ...(post.image_url ? { image: [post.image_url] } : {}),
      datePublished: post.published_at, dateModified: post.updated_at || post.published_at,
      author: { "@type": "Organization", name: author },
      publisher: { "@type": "Organization", name: site.name, url: site.url },
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <main>
      <JsonLd data={ld} />
      <article className="mx-auto max-w-3xl px-5 pb-16 pt-8 sm:pt-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink/60">
          <Link href="/blog" className="hover:text-emerald">Blog</Link>
          <span className="mx-2" aria-hidden>/</span>
          <span className="text-ink">{post.category || "Guide"}</span>
        </nav>

        <header>
          <span className="rounded-full bg-mint px-2.5 py-1 text-[11px] font-semibold text-emerald">{post.category || "Guide"}</span>
          <h1 className="mt-4 text-balance font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl">{post.title}</h1>
          {post.excerpt && <p className="mt-4 text-lg leading-relaxed text-ink/70">{post.excerpt}</p>}
          <p className="mt-5 text-sm text-ink/60">
            By {author} · <time dateTime={post.published_at}>{fmtDate(post.published_at, true)}</time> · {mins} min read
          </p>
        </header>

        {post.image_url && (
          <div className="mt-8 aspect-[16/9] overflow-hidden rounded-3xl bg-mint"><PostCover post={post} /></div>
        )}

        <div className="prose-post mt-8 sm:mt-10" dangerouslySetInnerHTML={{ __html: withImages(post) }} />

        <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6">
          <span className="text-sm font-semibold">Share</span>
          <a href={share} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2.5 text-sm font-semibold hover:border-emerald hover:text-emerald"><WhatsAppIcon /> WhatsApp</a>
        </div>

        <aside className="mt-10 rounded-3xl bg-emerald p-7 text-center text-white sm:p-10">
          <h2 className="font-serif text-3xl leading-tight">Not sure how your CV measures up?</h2>
          <p className="mx-auto mt-3 max-w-lg leading-relaxed text-white/75">Get a free ATS score with the fixes that matter most, or message us and we will tell you what we would change.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/ats-checker" variant="light">Check your CV free</Button>
            <Button href={wa(`Hi, I read "${post.title}" and want help with my CV.`)} variant="outlineLight"><WhatsAppIcon /> Chat on WhatsApp</Button>
          </div>
        </aside>
      </article>

      {related.length > 0 && (
        <section className="border-t border-line bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14">
            <h2 className="mb-8 font-serif text-3xl">Keep reading</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {related.map((p) => <BlogCard key={p.id} post={p} />)}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
