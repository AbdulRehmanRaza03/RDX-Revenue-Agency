import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts, blogCategories } from "@/lib/blog";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Blog — B2B Lead Generation Insights",
  description:
    "Practical guides and insights on B2B lead generation, prospect research, decision-maker identification, and personalized cold email outreach.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <Reveal>
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Blog
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            Practical, honest insights on B2B lead generation, prospect
            research, and personalized outreach.
          </p>
        </Reveal>

        {/* Categories */}
        <div className="mt-6 flex flex-wrap gap-2">
          {blogCategories.map((cat) => (
            <span
              key={cat}
              className="rounded-full border border-border-light px-3 py-1 text-xs font-medium text-foreground/70 dark:border-border-dark"
            >
              {cat}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-5">
          {blogPosts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.04}>
              <Link
                href={`/blog/${post.slug}`}
                className="block rounded-xl border border-border-light bg-surface-light p-6 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md dark:border-border-dark dark:bg-surface-dark"
              >
                <div className="flex items-center gap-2 text-xs text-foreground/60">
                  <span className="font-medium text-accent">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readingTime}</span>
                </div>
                <h2 className="mt-2 font-display text-xl font-semibold text-foreground">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {post.description}
                </p>
                <p className="mt-3 text-xs text-foreground/50">
                  {post.author} · {post.publishedAt}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
