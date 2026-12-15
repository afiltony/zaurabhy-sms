import { NextResponse } from "next/server";
import { z } from "zod";
import { getClientIp, isRateLimited } from "@/lib/admin/rate-limit";
import { sendLeadNotification } from "@/lib/mail";
import { getOrder, updateOrder } from "@/lib/orders";
import { UTR_PATTERN } from "@/lib/upi";

const schema = z.object({
  orderId: z.string().uuid(),
  reference: z.string().trim().regex(UTR_PATTERN, "Enter the 12-digit UPI reference (UTR)"),
});

/** The customer reports the UTR of their UPI payment. The order stays unpaid until verified. */
export async function POST(request: Request) {
  if (isRateLimited(`upi-reference:${getClientIp(request.headers)}`, 10, 10 * 60_000)) {
    return NextResponse.json(
      { error: "Too many attempts. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid request" },
      { status: 400 },
    );
  }

  const { orderId, reference } = parsed.data;
  const order = await getOrder(orderId);
  if (!order || order.paymentMethod !== "upi") {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }
  if (order.status !== "created") {
    return NextResponse.json({ error: "This order's payment is already recorded." }, { status: 409 });
  }

  await updateOrder(orderId, { upiReference: reference });

  const siteUrl = (process.env.SITE_URL || "https://www.zaurabhya.com").replace(/\/+$/, "");
  await sendLeadNotification(`UPI payment to verify: ${order.orderNumber} (₹${order.amount})`, {
    Order: order.orderNumber,
    Amount: `₹${order.amount}`,
    "UPI reference (UTR)": reference,
    Customer: order.fullName,
    Phone: order.phone,
    "Verify in admin": `${siteUrl}/admin/orders/${order.id}`,
  });

  return NextResponse.json({ ok: true });
}
