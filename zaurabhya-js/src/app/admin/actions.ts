"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  endAdminSession,
  isCorrectPassword,
  requireAdmin,
  startAdminSession,
} from "@/lib/admin/auth";
import { getClientIp, isRateLimited } from "@/lib/admin/rate-limit";
import { FULFILLMENT_STATUSES, getOrder, updateOrder, type FulfillmentStatus } from "@/lib/orders";

const text = (form: FormData, name: string, max = 500) =>
  String(form.get(name) ?? "").trim().slice(0, max);

export async function loginAction(form: FormData) {
  const ip = getClientIp(await headers());
  if (isRateLimited(`admin-login:${ip}`, 5, 15 * 60_000)) {
    redirect("/admin/login?error=locked");
  }
  if (!isCorrectPassword(String(form.get("password") ?? ""))) {
    redirect("/admin/login?error=invalid");
  }
  await startAdminSession();
  redirect("/admin");
}

export async function logoutAction() {
  await endAdminSession();
  redirect("/admin/login");
}

export async function updateOrderAction(form: FormData) {
  await requireAdmin();
  const id = text(form, "id", 100);
  const back = `/admin/orders/${encodeURIComponent(id)}`;

  const fulfillment = text(form, "fulfillment") as FulfillmentStatus;
  if (!FULFILLMENT_STATUSES.includes(fulfillment)) {
    redirect(`${back}?error=${encodeURIComponent("Choose a valid order status.")}`);
  }
  const order = await getOrder(id);
  if (!order) redirect("/admin?error=" + encodeURIComponent("Order not found."));

  await updateOrder(id, {
    fulfillment,
    trackingNumber: text(form, "trackingNumber", 100) || undefined,
    adminNote: text(form, "adminNote", 2000) || undefined,
  });
  revalidatePath("/admin", "layout");
  redirect(`${back}?notice=${encodeURIComponent("Order updated.")}`);
}

/** Records that a UPI (or older cash-on-delivery) payment was received. */
export async function markPaidAction(form: FormData) {
  await requireAdmin();
  const id = text(form, "id", 100);
  const back = `/admin/orders/${encodeURIComponent(id)}`;
  const order = await getOrder(id);
  if (!order) redirect("/admin?error=" + encodeURIComponent("Order not found."));
  if (!["upi", "cod"].includes(order.paymentMethod) || order.status === "paid") {
    redirect(`${back}?error=${encodeURIComponent("Only unpaid UPI or cash-on-delivery orders can be marked paid here.")}`);
  }
  await updateOrder(id, { status: "paid" });
  revalidatePath("/admin", "layout");
  redirect(`${back}?notice=${encodeURIComponent("Marked as paid. The customer now sees the order as confirmed.")}`);
}
