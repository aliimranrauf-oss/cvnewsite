import PageHero from "../../components/PageHero";
import BlogList from "../../components/BlogList";
import { JsonLd } from "../../components/ContentPage";
import { getPosts } from "../../lib/blog";
import { site } from "../../lib/site";

export const metadata = {
  title: "Blog: CV, LinkedIn and job search guides for the Gulf",
  description: "Practical guides on UAE CV format, Saudization, ATS-friendly CVs and LinkedIn for professionals applying to employers in the UAE and Saudi Arabia.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Blog: CV, LinkedIn and job search guides for the Gulf", url: "/blog", type: "website" },
};

// New or edited posts appear within 5 minutes, no redeploy needed.
export const revalidate = 300;

export default async function Page() {
  const posts = await getPosts();
  const ld = {
    "@context": "https://schema.org", "@type": "Blog", name: `${site.name} Blog`, url: `${site.url}/blog`,
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    blogPost: posts.slice(0, 20).map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${site.url}/blog/${p.slug}`, datePublished: p.published_at })),
  };
  return (
    <main>
      <JsonLd data={ld} />
      <PageHero eyebrow="Blog" title="Guides for getting hired in the Gulf">
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">CV format, ATS, LinkedIn and job search advice for professionals applying to employers in the UAE and Saudi Arabia.</p>
      </PageHero>
      <section className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        {posts.length ? <BlogList posts={posts} /> : <p className="py-16 text-center text-ink/60">No posts yet. Check back soon.</p>}
      </section>
    </main>
  );
}
