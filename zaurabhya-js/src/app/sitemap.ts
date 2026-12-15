import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blog";
import { PRODUCTS } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.zaurabhya.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://www.zaurabhya.com/products",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.zaurabhya.com/christmas",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...PRODUCTS.map((product) => ({
      url: `https://www.zaurabhya.com/products/${product.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    {
      url: "https://www.zaurabhya.com/blog",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...BLOG_POSTS.flatMap((post) =>
      ["", ...Object.keys(post.translations ?? {}).map((code) => `/${code}`)].map((suffix) => ({
        url: `https://www.zaurabhya.com/blog/${post.slug}${suffix}`,
        lastModified: new Date(post.date),
        changeFrequency: "monthly" as const,
        priority: suffix ? 0.5 : 0.6,
      })),
    ),
    {
      url: "https://www.zaurabhya.com/register",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://www.zaurabhya.com/contact",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://www.zaurabhya.com/privacy-policy",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://www.zaurabhya.com/shipping-policy",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://www.zaurabhya.com/terms-of-use",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://www.zaurabhya.com/return-policy",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
