import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/blog";
import { founder } from "@/lib/founder";
import { siteConfig } from "@/lib/siteConfig";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
    },
    mainEntityOfPage: `${siteConfig.siteUrl}/blog/${post.slug}`,
  };

  // Parse the markdown-like content into paragraphs + headings.
  const blocks = post.content
    .split("\n")
    .filter((line) => line.trim() !== "");

  return (
    <div className="bg-background">
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-1 text-sm text-foreground/60">
            <li><Link href="/" className="hover:text-foreground">Home</Link></li>
            <span aria-hidden="true"> / </span>
            <li><Link href="/blog" className="hover:text-foreground">Blog</Link></li>
            <span aria-hidden="true"> / </span>
            <li aria-current="page" className="text-foreground">{post.title.slice(0, 40)}…</li>
          </ol>
        </nav>

        <header>
          <div className="flex items-center gap-2 text-xs text-foreground/60">
            <span className="font-medium text-accent">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime}</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-3 text-xs text-foreground/50">
            By {post.author} · {post.publishedAt}
          </p>
        </header>

        <div className="mt-8 flex flex-col gap-4 text-base leading-relaxed text-foreground/80">
          {blocks.map((block, i) => {
            if (block.startsWith("## ")) {
              return (
                <h2 key={i} className="pt-4 font-display text-xl font-semibold text-foreground">
                  {block.slice(3)}
                </h2>
              );
            }
            if (block.startsWith("### ")) {
              return (
                <h3 key={i} className="pt-2 font-display text-lg font-semibold text-foreground">
                  {block.slice(4)}
                </h3>
              );
            }
            return <p key={i}>{block}</p>;
          })}
        </div>

        {/* Author + CTA */}
        <div className="mt-12 rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
          <p className="font-display text-sm font-semibold text-foreground">
            About the author
          </p>
          <p className="mt-2 text-sm text-foreground/70">
            {founder.name}, {founder.title} of {siteConfig.brandName}.{" "}
            {founder.bio[0]}
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Book a Meeting
          </Link>
        </div>
      </article>
    </div>
  );
}
