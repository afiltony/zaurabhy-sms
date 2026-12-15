import { getVariant } from "@/data/products";
import { computeChargeableWeightKg, computeShipping, type CartLike } from "@/data/shipping";
import { getCourierRates } from "@/lib/shiprocket";

export type LiveShippingQuote = {
  courier: string;
  /** Rupees. */
  cost: number;
  weightKg: number;
  etaDays?: number;
  /** "live" is Shiprocket's cheapest courier; "estimate" is the built-in rate table. */
  source: "live" | "estimate";
};

/**
 * Cheapest way to ship this cart to this pincode. Uses live Shiprocket rates
 * across all its couriers when configured, and otherwise (or if Shiprocket
 * is down or serves no courier there) the built-in rate table, so checkout
 * never stops working.
 */
export async function quoteShipping(
  items: CartLike,
  state: string,
  pincode: string | undefined,
  cod: boolean,
): Promise<LiveShippingQuote | null> {
  const estimate = computeShipping(items, state);
  if (!estimate) return null;

  if (pincode && /^[0-9]{6}$/.test(pincode)) {
    const declaredValue = items.reduce(
      (sum, item) => sum + (getVariant(item.slug, item.variantId)?.price ?? 0) * item.quantity,
      0,
    );
    const rates = await getCourierRates({
      deliveryPincode: pincode,
      // Already the larger of actual and volumetric weight, so no box size is needed.
      weightKg: computeChargeableWeightKg(items),
      cod,
      declaredValue,
    });
    const cheapest = rates?.[0];
    if (cheapest) {
      return {
        courier: cheapest.courier,
        cost: cheapest.cost,
        weightKg: estimate.weightKg,
        ...(cheapest.etaDays ? { etaDays: cheapest.etaDays } : {}),
        source: "live",
      };
    }
  }

  return {
    courier: estimate.courier,
    cost: estimate.cost,
    weightKg: estimate.weightKg,
    source: "estimate",
  };
}
