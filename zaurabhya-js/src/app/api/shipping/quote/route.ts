import { NextResponse } from "next/server";
import { z } from "zod";
import { getVariant } from "@/data/products";
import { INDIAN_STATES } from "@/data/shipping";
import { quoteShipping } from "@/lib/shipping-quote";
import { paymentMethodOptions } from "@/lib/validation";

const quoteSchema = z.object({
  state: z.enum(INDIAN_STATES),
  pincode: z.string().trim().regex(/^[0-9]{6}$/).optional(),
  paymentMethod: z.enum(paymentMethodOptions).optional(),
  items: z
    .array(
      z.object({
        slug: z.string().trim().min(1),
        variantId: z.string().trim().min(1),
        quantity: z.number().int().min(1).max(999),
      }),
    )
    .min(1)
    .max(50),
});

/** Cheapest shipping for the checkout summary. create-order prices it again itself. */
export async function POST(request: Request) {
  const parsed = quoteSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const { items, state, pincode } = parsed.data;
  if (items.some((item) => !getVariant(item.slug, item.variantId))) {
    return NextResponse.json({ error: "Unknown product" }, { status: 400 });
  }

  // No cash on delivery any more, so never ask couriers for a COD price.
  const quote = await quoteShipping(items, state, pincode, false);
  if (!quote) {
    return NextResponse.json({ error: "Could not calculate shipping" }, { status: 400 });
  }
  return NextResponse.json(quote);
}
