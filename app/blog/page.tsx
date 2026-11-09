import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, Calendar, ArrowRight, Sparkles, BookOpen, Search } from "lucide-react";
import { blogPosts, blogCategories } from "@/lib/blog";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "B2B Outbound & Lead Generation Insights Blog",
  description:
    "Authoritative, research-backed guides on B2B lead generation, cold email deliverability (SPF/DKIM/DMARC), prospect research, and sales pipeline growth.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const featuredPost = blogPosts[0];
  const remainingPosts = blogPosts.slice(1);

  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Page Hero */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3.5 py-1 text-xs font-semibold text-accent">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Research-Backed Outbound Intelligence</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            B2B Lead Generation &amp; Outbound Engineering Guides
          </h1>
          <p className="mt-4 text-base leading-relaxed text-foreground/70 sm:text-lg">
            Practical strategies, technical deliverability frameworks, and actionable checklists to build a predictable outbound revenue engine.
          </p>

          {/* Categories Pill Bar */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            <span className="rounded-full bg-accent px-3.5 py-1 text-xs font-semibold text-white">
              All Articles ({blogPosts.length})
            </span>
            {blogCategories.map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-border-light bg-surface-light px-3.5 py-1 text-xs font-medium text-foreground/75 transition-colors hover:border-accent hover:text-accent dark:border-border-dark dark:bg-surface-dark"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Featured Post Card */}
        {featuredPost && (
          <div className="mt-14">
            <Reveal>
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="group relative grid gap-8 overflow-hidden rounded-2xl border border-border-light bg-surface-light p-6 transition-all hover:border-accent/40 hover:shadow-xl dark:border-border-dark dark:bg-surface-dark lg:grid-cols-2 lg:p-8"
              >
                <div className="relative h-64 w-full overflow-hidden rounded-xl sm:h-80 lg:h-full">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    priority
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 rounded-full bg-accent px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                    Featured Guide
                  </div>
                </div>

                <div className="flex flex-col justify-between py-2">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-foreground/60">
                      <span className="font-semibold text-accent">{featuredPost.category}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {featuredPost.readingTime}
                      </span>
                    </div>

                    <h2 className="mt-3 font-display text-2xl font-bold text-foreground group-hover:text-accent transition-colors sm:text-3xl">
                      {featuredPost.title}
                    </h2>

                    <p className="mt-4 text-sm leading-relaxed text-foreground/70 sm:text-base">
                      {featuredPost.description}
                    </p>

                    {featuredPost.keyTakeaways && (
                      <div className="mt-5 space-y-1.5 border-t border-border-light pt-4 dark:border-border-dark">
                        <p className="text-xs font-bold uppercase tracking-wider text-foreground/60">
                          Inside this guide:
                        </p>
                        {featuredPost.keyTakeaways.slice(0, 2).map((takeaway, idx) => (
                          <p key={idx} className="text-xs text-foreground/70 line-clamp-1">
                            ✓ {takeaway}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border-light pt-4 text-xs dark:border-border-dark">
                    <span className="text-foreground/50">
                      By {featuredPost.author} · {featuredPost.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-accent group-hover:translate-x-1 transition-transform">
                      Read Complete Guide
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        )}

        {/* All Remaining Articles Grid */}
        <div className="mt-14">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-bold text-foreground">
              All Outbound Strategy Guides
            </h2>
            <span className="text-xs text-foreground/50">
              Showing {remainingPosts.length} in-depth articles
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {remainingPosts.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.03}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border-light bg-surface-light p-5 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg dark:border-border-dark dark:bg-surface-dark"
                >
                  <div>
                    {/* Post Image Thumbnail */}
                    <div className="relative mb-4 h-44 w-full overflow-hidden rounded-xl">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-2.5 left-2.5 rounded-full bg-background/90 px-2.5 py-0.5 text-[10px] font-bold text-foreground backdrop-blur-xs">
                        {post.category}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] text-foreground/55">
                      <Clock className="h-3 w-3" />
                      <span>{post.readingTime}</span>
                      <span>·</span>
                      <span>{post.publishedAt}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-bold text-foreground line-clamp-2 group-hover:text-accent transition-colors">
                      {post.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-foreground/70 line-clamp-3">
                      {post.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border-light pt-3.5 text-xs dark:border-border-dark">
                    <span className="text-[11px] text-foreground/50">
                      {post.author}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-accent group-hover:translate-x-0.5 transition-transform">
                      Read
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Bottom Consultation Banner */}
        <div className="mt-20 rounded-3xl border border-accent/20 bg-linear-to-r from-accent/10 via-surface-light to-surface-light p-8 text-center dark:via-surface-dark sm:p-12">
          <h3 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
            Ready to implement these outbound strategies for your sales pipeline?
          </h3>
          <p className="mt-3 max-w-2xl mx-auto text-sm leading-relaxed text-foreground/75 sm:text-base">
            Skip the trial and error. Let our specialized engineering team configure your secondary domains, ICP prospect lists, and compliant cold email infrastructure.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-hover hover:shadow-md"
            >
              Book a Strategy Session
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-xl border border-border-light bg-background px-6 py-3 text-sm font-semibold text-foreground transition-all hover:bg-surface-light dark:border-border-dark dark:hover:bg-surface-dark"
            >
              Review Pricing &amp; Pilot Options
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
