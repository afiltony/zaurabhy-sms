import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import ProductPurchasePanel from "@/components/ProductPurchasePanel";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { paiseToDecimal, toMerchantListings } from "@/lib/merchant";
import RegionalBreakfastTerms from "@/components/RegionalBreakfastTerms";
import { REGIONAL_BREAKFAST_KEYWORDS, withSiteKeywords, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata(
  props: PageProps<"/products/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const breakfastKeywords = product.breakfastTerms ? REGIONAL_BREAKFAST_KEYWORDS : [];

  return {
    title: product.seoTitle ? { absolute: product.seoTitle } : product.name,
    description: product.seoDescription ?? product.description,
    alternates: { canonical: `/products/${product.slug}` },
    keywords: withSiteKeywords(...product.keywords, ...breakfastKeywords),
  };
}

export default async function ProductPage(
  props: PageProps<"/products/[slug]">,
) {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const listings = toMerchantListings(product);
  const reviews = product.reviews ?? [];
  // Prices are reviewed yearly; keep the offer valid until the end of next year.
  const priceValidUntil = `${new Date().getFullYear() + 1}-12-31`;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.longDescription,
    image: product.images
      .filter((src): src is string => Boolean(src))
      .map((src) => `${SITE_URL}${src}`),
    sku: product.slug,
    brand: { "@type": "Brand", name: "ZAURABHYA" },
    url: `${SITE_URL}/products/${product.slug}`,
    // One offer per pack size, matching the Merchant Center feed.
    offers: listings.map((listing) => ({
      "@type": "Offer",
      sku: listing.id,
      name: listing.title,
      url: listing.url,
      priceCurrency: "INR",
      price: paiseToDecimal(listing.pricePaise),
      priceValidUntil,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: "ZAURABHYA" },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: paiseToDecimal(listing.shippingPaise),
          currency: "INR",
        },
        shippingDestination: { "@type": "DefinedRegion", addressCountry: "IN" },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "IN",
        returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
        merchantReturnLink: `${SITE_URL}/return-policy`,
      },
    })),
    // Ratings only appear once the product has real reviews in src/data/products.ts.
    ...(reviews.length > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: (
          reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        ).toFixed(1),
        reviewCount: reviews.length,
        bestRating: 5,
      },
      review: reviews.map((r) => ({
        "@type": "Review",
        author: { "@type": "Person", name: r.author },
        ...(r.date && { datePublished: r.date }),
        reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
        reviewBody: r.body,
      })),
    }),
  };

  return (
    <div className="px-4 py-14 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <div className="mx-auto max-w-5xl">
        <Link
          href="/products"
          className="text-sm font-semibold text-ink-muted transition hover:text-coral"
        >
          &larr; Back to shop
        </Link>

        <h1 className="mt-5 font-heading text-3xl font-bold text-ink sm:text-4xl">
          {product.heading ?? product.name}
        </h1>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
          <ProductGallery images={product.images} name={product.name} caption={product.caption} />

          <div className="lg:sticky lg:top-24">
            <ProductPurchasePanel slug={product.slug} variants={product.variants} />

            {product.amazonUrl && (
              <a
                href={product.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-bold text-ink-soft transition hover:border-coral hover:text-coral"
              >
                <ExternalLink className="h-4 w-4" />
                Available on Amazon
              </a>
            )}
          </div>
        </div>

        <div className="mt-10 max-w-2xl">
          <h2 className="font-heading text-lg font-bold text-ink">
            About this item
          </h2>
          <ul className="mt-3 space-y-2">
            {product.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                {point}
              </li>
            ))}
          </ul>

          <h2 className="mt-8 font-heading text-lg font-bold text-ink">
            Product description
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {product.longDescription}
          </p>

          {product.breakfastTerms && <RegionalBreakfastTerms />}
        </div>
      </div>
    </div>
  );
}
