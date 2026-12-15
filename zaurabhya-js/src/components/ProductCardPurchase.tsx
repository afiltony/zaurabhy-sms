import AddToCartButton from "@/components/AddToCartButton";
import BuyNowButton from "@/components/BuyNowButton";
import { getDefaultVariant, getLowestPrice, type Product } from "@/data/products";

/** Price line and Buy Now / Add to cart buttons for a product card. */
export default function ProductCardPurchase({
  product,
  layout,
}: {
  product: Product;
  layout: "stack" | "row";
}) {
  const width = layout === "stack" ? "w-full" : "flex-1";
  return (
    <>
      <p className="mt-3 text-sm font-bold text-ink">
        From &#8377;{getLowestPrice(product)}
        <span className="font-normal text-ink-muted">
          {" "}
          / {getDefaultVariant(product).label}
        </span>
      </p>
      <div className={`mt-4 flex gap-2 ${layout === "stack" ? "flex-col" : "items-center"}`}>
        <BuyNowButton
          slug={product.slug}
          variantId={getDefaultVariant(product).id}
          className={`${width} rounded-full bg-coral px-4 py-2.5 text-center text-sm font-bold text-white transition hover:bg-teal`}
        />
        <AddToCartButton
          slug={product.slug}
          variantId={getDefaultVariant(product).id}
          className={`${width} rounded-full border-[1.5px] border-coral px-4 py-2.5 text-center text-sm font-bold text-coral transition hover:bg-coral hover:text-white`}
        />
      </div>
    </>
  );
}
