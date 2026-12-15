import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticle, { getPostText } from "@/components/BlogArticle";
import { BLOG_POSTS, getPostBySlug } from "@/data/blog";
import { getBlogLanguage } from "@/data/blog-languages";
import { blogAlternates } from "@/lib/blog-alternates";
import { withSiteKeywords } from "@/lib/seo";

// Only the translations that exist; any other language code is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.flatMap((post) =>
    Object.keys(post.translations ?? {}).map((lang) => ({ slug: post.slug, lang })),
  );
}

function resolve(slug: string, lang: string) {
  const post = getPostBySlug(slug);
  const language = getBlogLanguage(lang);
  if (!post || !language || !post.translations?.[language.code as keyof typeof post.translations]) {
    return null;
  }
  return { post, language };
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]/[lang]">,
): Promise<Metadata> {
  const { slug, lang } = await props.params;
  const found = resolve(slug, lang);
  if (!found) return {};
  const { post, language } = found;
  const text = getPostText(post, language);

  return {
    title: text.title,
    description: text.excerpt,
    keywords: withSiteKeywords("Kerala rice farming blog", ...(post.keywords ?? [])),
    alternates: blogAlternates(post, `/blog/${post.slug}/${language.code}`),
    openGraph: {
      locale: language.code,
      ...(post.coverImage ? { images: [{ url: post.coverImage, alt: text.coverAlt }] } : {}),
    },
  };
}

export default async function TranslatedBlogPostPage(
  props: PageProps<"/blog/[slug]/[lang]">,
) {
  const { slug, lang } = await props.params;
  const found = resolve(slug, lang);
  if (!found) notFound();

  return <BlogArticle post={found.post} language={found.language} />;
}
