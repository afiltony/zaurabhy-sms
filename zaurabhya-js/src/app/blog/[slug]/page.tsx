import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticle from "@/components/BlogArticle";
import { BLOG_POSTS, getPostBySlug } from "@/data/blog";
import { blogAlternates } from "@/lib/blog-alternates";
import { withSiteKeywords } from "@/lib/seo";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt,
    keywords: withSiteKeywords("Kerala rice farming blog", ...(post.keywords ?? [])),
    alternates: blogAlternates(post, `/blog/${post.slug}`),
    openGraph: post.coverImage
      ? { images: [{ url: post.coverImage, alt: post.coverAlt ?? post.title }] }
      : undefined,
  };
}

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return <BlogArticle post={post} />;
}
