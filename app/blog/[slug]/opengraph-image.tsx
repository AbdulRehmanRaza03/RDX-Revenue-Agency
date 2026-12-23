import { blogPosts } from "@/lib/blog";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "RDX Revenue Agency blog";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  return renderOgImage({
    label: post ? `${post.category} guide` : "RDX Revenue Agency blog",
    title: post?.title ?? "B2B outbound guides",
  });
}
