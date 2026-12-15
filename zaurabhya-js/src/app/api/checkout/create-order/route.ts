import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { checkoutSchema } from "@/lib/validation";
import { resolveOrderPricing } from "@/lib/checkout";
import { createOrder, getNextOrderNumber } from "@/lib/orders";

/**
 * Saves the order as unpaid. The customer then pays by UPI on the order page
 * and reports the UTR; the order becomes paid only once it is verified in /admin.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = checkoutSchema.safeParse(body);

  if (!parsed.success) {
    console.error("Checkout validation failed:", JSON.stringify(parsed.error.issues));
    return NextResponse.json(
      { error: "Invalid submission", issues: parsed.error.issues },
      { status: 400 },
    );
  }

  // paymentMethod is always "upi"; poBox and confirmPhone were for cash on delivery, no longer offered.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { items, paymentMethod, confirmPhone, poBox, ...shipping } = parsed.data;

  const pricing = await resolveOrderPricing(items, shipping);
  if ("error" in pricing) {
    return NextResponse.json({ error: pricing.error }, { status: 400 });
  }

  const orderId = randomUUID();
  const orderNumber = await getNextOrderNumber();
  await createOrder({
    id: orderId,
    orderNumber,
    paymentMethod: "upi",
    items,
    currency: "INR",
    ...pricing,
    ...shipping,
  });

  return NextResponse.json({ configured: true, orderId, orderNumber, amount: pricing.amount });
}
