import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Calendar, User, CheckCircle2, PlayCircle, BookOpen, ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/blog";
import { founder } from "@/lib/founder";
import { siteConfig } from "@/lib/siteConfig";
import Image from "next/image";


/** Minimal inline formatting for article text: **bold** and [label](https://…). */
function renderInline(text: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={k++} className="font-semibold text-foreground">{m[1]}</strong>);
    else
      out.push(
        <a key={k++} href={m[3]} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
          {m[2]}
        </a>
      );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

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

  // Find 3 related posts from same category or general list
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: `${siteConfig.siteUrl}/blog/${post.slug}/opengraph-image`,
    datePublished: post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.siteUrl}/logo-full.png`,
      },
    },
    mainEntityOfPage: `${siteConfig.siteUrl}/blog/${post.slug}`,
  };

  // Split lines into structured markdown rendering
  const lines = post.content.split("\n");

  return (
    <div className="bg-background py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-xs font-medium text-foreground/60">
            <li>
              <Link href="/" className="hover:text-accent transition-colors">
                Home
              </Link>
            </li>
            <span aria-hidden="true">/</span>
            <li>
              <Link href="/blog" className="hover:text-accent transition-colors">
                Blog
              </Link>
            </li>
            <span aria-hidden="true">/</span>
            <li aria-current="page" className="text-foreground truncate max-w-xs">
              {post.title}
            </li>
          </ol>
        </nav>

        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to all guides
          </Link>
        </div>

        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs text-foreground/70">
            <span className="rounded-full bg-accent/10 px-3 py-1 font-semibold text-accent">
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.readingTime}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {post.publishedAt}
            </span>
            <span className="flex items-center gap-1">
              <User className="h-3.5 w-3.5" />
              {post.author}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            {post.description}
          </p>
          {post.image && (
            <div className="relative mt-8 aspect-[16/8] overflow-hidden rounded-[1.5rem]">
              <Image src={post.image} alt="" fill priority sizes="(min-width: 896px) 860px, 100vw" className="object-cover" />
            </div>
          )}
        </header>

        {/* Key Takeaways Box */}
        {post.keyTakeaways && post.keyTakeaways.length > 0 && (
          <div className="mb-10 rounded-2xl border border-accent/20 bg-accent/5 p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white">
                <BookOpen className="h-4 w-4" />
              </div>
              <h2 className="font-display text-lg font-bold text-foreground">
                Key Strategic Takeaways
              </h2>
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-1">
              {post.keyTakeaways.map((takeaway, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/80 leading-relaxed">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-success mt-0.5" />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Content Body */}
        <div className="prose prose-lg dark:prose-invert max-w-none flex flex-col gap-5 text-base leading-relaxed text-foreground/85">
          {lines.map((line, i) => {
            const trimmed = line.trim();
            if (!trimmed) return null;

            if (trimmed.startsWith("### ")) {
              return (
                <h3
                  key={i}
                  className="mt-6 pt-2 font-display text-xl font-bold text-foreground"
                >
                  {trimmed.slice(4)}
                </h3>
              );
            }

            if (trimmed.startsWith("## ")) {
              return (
                <h2
                  key={i}
                  className="mt-8 pt-4 border-t border-border-light font-display text-2xl font-bold tracking-tight text-foreground dark:border-border-dark"
                >
                  {trimmed.slice(3)}
                </h2>
              );
            }

            if (trimmed.startsWith("- ")) {
              return (
                <div key={i} className="flex items-start gap-2.5 pl-2 text-foreground/80">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{renderInline(trimmed.slice(2))}</span>
                </div>
              );
            }

            if (trimmed.startsWith("```")) {
              return null; // Ignore fence markers for simple view
            }

            return <p key={i} className="leading-relaxed">{renderInline(trimmed)}</p>;
          })}
        </div>

        {post.sources && post.sources.length > 0 && (
          <section aria-labelledby="sources-heading" className="mt-12 border-t border-border-light pt-8">
            <h2 id="sources-heading" className="font-display text-xl font-bold text-foreground">
              Sources
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-[15px] text-foreground/75">
              {post.sources.map((src) => (
                <li key={src.url}>
                  <a href={src.url} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
                    {src.title}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Practical Implementation Blueprint */}
        {post.keyTakeaways && post.keyTakeaways.length > 0 && (
          <div className="mt-12 rounded-2xl border border-border-light bg-surface-light p-6 shadow-sm dark:border-border-dark dark:bg-surface-dark sm:p-8">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white">
                  <PlayCircle className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-foreground">
                    Practical Implementation Checklist
                  </h3>
                  <p className="text-xs text-foreground/60">
                    {post.youtubeTitle || "Step-by-step operational execution summary"}
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-block rounded-full border border-border-light bg-background px-3 py-1 text-xs font-semibold text-foreground/70 dark:border-border-dark">
                RDX Field Guide
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {post.keyTakeaways.map((step, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-border-light bg-background p-4 dark:border-border-dark"
                >
                  <span className="font-mono text-xs font-bold text-accent">
                    STEP 0{idx + 1}
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-foreground/80">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Author Bio & Strategy Session CTA */}
        <div className="mt-12 rounded-2xl border border-accent/20 bg-linear-to-br from-accent/5 via-surface-light to-surface-light p-8 dark:from-accent/10 dark:via-surface-dark dark:bg-surface-dark">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-accent/40 bg-accent/20 text-accent font-display text-xl font-bold">
              AR
            </div>
            <div className="flex-1">
              <span className="text-xs font-bold text-accent">
                Article Author &amp; Lead Outbound Strategist
              </span>
              <h3 className="font-display text-lg font-bold text-foreground">
                {founder.name}
              </h3>
              <p className="mt-1 text-xs text-foreground/60">
                {founder.title} · {siteConfig.brandName}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                {founder.bio[0]}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-border-light pt-6 dark:border-border-dark">
            <div>
              <p className="text-sm font-semibold text-foreground">
                Want this outbound system engineered for your business?
              </p>
              <p className="text-xs text-foreground/60">
                A free 30-minute ICP and deliverability review with Abdul.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-hover hover:shadow-md"
            >
              Book a strategy call
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Related Articles */}
        <div className="mt-16 pt-12 border-t border-border-light dark:border-border-dark">
          <h3 className="font-display text-2xl font-bold text-foreground">
            Continue Reading
          </h3>
          <p className="mt-1 text-sm text-foreground/60">
            More research-backed guides on B2B lead generation and email deliverability.
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {relatedPosts.map((related) => (
              <Link
                key={related.slug}
                href={`/blog/${related.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-border-light bg-surface-light p-5 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-md dark:border-border-dark dark:bg-surface-dark"
              >
                <div>
                  <div className="relative mb-3 h-32 w-full overflow-hidden rounded-lg">
                    <Image src={related.image} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                  </div>
                  <span className="text-[10px] font-bold text-accent">
                    {related.category}
                  </span>
                  <h4 className="mt-1 font-display text-sm font-bold text-foreground line-clamp-2 group-hover:text-accent transition-colors">
                    {related.title}
                  </h4>
                </div>
                <div className="mt-4 flex items-center justify-between text-[11px] text-foreground/65">
                  <span>{related.readingTime}</span>
                  <span className="font-semibold text-accent group-hover:translate-x-0.5 transition-transform">
                    Read →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
