import type { Metadata } from "next";
import type { BlogPost } from "@/data/blog";

/** Canonical URL plus hreflang links between a post and its translations. */
export function blogAlternates(post: BlogPost, canonical: string): Metadata["alternates"] {
  const codes = Object.keys(post.translations ?? {});
  if (codes.length === 0) return { canonical };
  return {
    canonical,
    languages: {
      en: `/blog/${post.slug}`,
      "x-default": `/blog/${post.slug}`,
      ...Object.fromEntries(codes.map((code) => [code, `/blog/${post.slug}/${code}`])),
    },
  };
}
