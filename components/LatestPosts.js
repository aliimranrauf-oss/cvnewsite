import BlogCard from "./BlogCard";
import Button from "./Button";
import { getPosts } from "../lib/blog";

// Home page block: three newest posts. Hidden if there are none.
export default async function LatestPosts() {
  const posts = (await getPosts()).slice(0, 3);
  if (!posts.length) return null;
  return (
    <section id="blog" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-xl font-serif text-4xl leading-tight sm:text-5xl">Guides for your Gulf job search.</h2>
          <Button href="/blog" variant="outline" className="self-start">All articles</Button>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => <BlogCard key={p.id} post={p} />)}
        </div>
      </div>
    </section>
  );
}
