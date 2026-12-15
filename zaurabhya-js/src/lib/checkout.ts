import { getVariant } from "@/data/products";
import { quoteShipping } from "@/lib/shipping-quote";
import type { CheckoutInput } from "@/lib/validation";

export type OrderPricing = {
  itemsSubtotal: number;
  shippingCost: number;
  courier: string;
  amount: number;
};

/** Prices an order on the server; the browser's shipping figure is never trusted. */
export async function resolveOrderPricing(
  items: CheckoutInput["items"],
  address: { state: CheckoutInput["state"]; pincode: CheckoutInput["pincode"] },
  paymentMethod: CheckoutInput["paymentMethod"],
): Promise<OrderPricing | { error: string }> {
  let itemsSubtotal = 0;
  for (const item of items) {
    const variant = getVariant(item.slug, item.variantId);
    if (!variant) {
      return { error: `Unknown product variant: ${item.slug} / ${item.variantId}` };
    }
    itemsSubtotal += variant.price * item.quantity;
  }

  const shippingQuote = await quoteShipping(
    items,
    address.state,
    address.pincode,
    paymentMethod === "cod",
  );
  if (!shippingQuote) {
    return { error: "Could not calculate shipping" };
  }

  return {
    itemsSubtotal,
    shippingCost: shippingQuote.cost,
    courier: shippingQuote.courier,
    amount: itemsSubtotal + shippingQuote.cost,
  };
}
