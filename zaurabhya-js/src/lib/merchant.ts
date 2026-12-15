import { PRODUCTS, type Product, type ProductVariant } from "@/data/products";
import { INDIAN_STATES, computeShipping } from "@/data/shipping";
import { SITE_URL } from "@/lib/seo";

/**
 * One pack size of a product as Google Shopping needs to see it. Shared by the
 * product page's structured data and the Merchant Center feed so the two can
 * never disagree.
 */
export type MerchantListing = {
  id: string;
  /** Groups the pack sizes of one product (Merchant Center item_group_id). */
  groupId: string;
  title: string;
  description: string;
  url: string;
  images: string[];
  productType: string;
  pricePaise: number;
  /** Highest shipping charge for this pack anywhere in India. */
  shippingPaise: number;
  shippingWeightKg: number;
};

/** Google accepts an overstated shipping cost but not an understated one, so quote the dearest state. */
function highestShippingPaise(product: Product, variant: ProductVariant) {
  const items = [{ slug: product.slug, variantId: variant.id, quantity: 1 }];
  return Math.max(
    ...INDIAN_STATES.map((state) => (computeShipping(items, state)?.cost ?? 0) * 100),
  );
}

export function toMerchantListings(product: Product): MerchantListing[] {
  const images = product.images
    .filter((src): src is string => Boolean(src))
    .map((src) => `${SITE_URL}${src}`);

  return product.variants.map((variant) => ({
    id: `${product.slug}-${variant.id}`,
    groupId: product.slug,
    title: `Zaurabhya ${product.name} - ${variant.label}`,
    description: product.longDescription,
    url: `${SITE_URL}/products/${product.slug}`,
    images,
    productType: product.slug.includes("rice") ? "Food > Rice" : "Food > Spices & Seasonings",
    pricePaise: variant.price * 100,
    shippingPaise: highestShippingPaise(product, variant),
    shippingWeightKg: variant.shipping.weightKg,
  }));
}

export function getMerchantListings(): MerchantListing[] {
  return PRODUCTS.flatMap(toMerchantListings);
}

/** "950.00" - the plain decimal format both schema.org and Merchant Center expect. */
export function paiseToDecimal(paise: number): string {
  return (paise / 100).toFixed(2);
}
