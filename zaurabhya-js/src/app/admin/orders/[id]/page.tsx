import Link from "next/link";
import { notFound } from "next/navigation";
import { markPaidAction, updateOrderAction } from "@/app/admin/actions";
import {
  AdminBanner,
  AdminHeader,
  StatusBadge,
  formatAdminDate,
  formatInr,
} from "@/components/admin/AdminChrome";
import { getProductBySlug, getVariant } from "@/data/products";
import { requireAdmin } from "@/lib/admin/auth";
import { FULFILLMENT_STATUSES, getOrderSummary } from "@/lib/orders";

const field =
  "w-full rounded-lg border border-border bg-white px-3 py-2 text-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/20";

export default async function AdminOrderPage(props: PageProps<"/admin/orders/[id]">) {
  await requireAdmin();
  const { id } = await props.params;
  const params = await props.searchParams;
  const order = await getOrderSummary(id);
  if (!order) notFound();

  const paymentRef =
    order.upiReference ??
    order.razorpayPaymentId ?? order.payuPaymentId ?? order.razorpayOrderId ?? order.payuTxnId;

  return (
    <>
      <Link href="/admin" className="mb-3 inline-block text-sm font-semibold text-ink-soft hover:text-coral">
        &larr; All orders
      </Link>
      <AdminHeader title={`Order ${order.orderNumber}`} />
      <AdminBanner notice={params.notice} error={params.error} />

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <section className="rounded-2xl border border-border bg-white p-5">
            <h2 className="mb-3 font-heading text-lg font-bold text-ink">Items</h2>
            <table className="w-full text-sm">
              <tbody className="divide-y divide-border">
                {order.items.map((item) => {
                  const product = getProductBySlug(item.slug);
                  const variant = getVariant(item.slug, item.variantId);
                  return (
                    <tr key={`${item.slug}-${item.variantId}`}>
                      <td className="py-2 text-ink">
                        {product?.name ?? item.slug}{" "}
                        <span className="text-ink-muted">({variant?.label ?? item.variantId})</span>
                      </td>
                      <td className="py-2 text-right text-ink-soft">
                        {item.quantity} &times; {variant ? formatInr(variant.price) : "-"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <dl className="mt-3 space-y-1 border-t border-border pt-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-soft">Items</dt>
                <dd>{formatInr(order.itemsSubtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-soft">Shipping ({order.courier})</dt>
                <dd>{formatInr(order.shippingCost)}</dd>
              </div>
              <div className="flex justify-between font-bold">
                <dt>Total</dt>
                <dd>{formatInr(order.amount)}</dd>
              </div>
            </dl>
          </section>

          <section className="rounded-2xl border border-border bg-white p-5">
            <h2 className="mb-3 font-heading text-lg font-bold text-ink">Update order</h2>
            <form action={updateOrderAction} className="grid gap-4 sm:grid-cols-2">
              <input type="hidden" name="id" value={order.id} />
              <label className="text-sm font-medium text-ink-soft">
                Status
                <select name="fulfillment" defaultValue={order.fulfillment ?? "pending"} className={`${field} mt-1 capitalize`}>
                  {FULFILLMENT_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium text-ink-soft">
                Tracking number
                <input name="trackingNumber" defaultValue={order.trackingNumber ?? ""} className={`${field} mt-1`} />
              </label>
              <label className="text-sm font-medium text-ink-soft sm:col-span-2">
                Private note
                <textarea name="adminNote" rows={3} defaultValue={order.adminNote ?? ""} className={`${field} mt-1`} />
              </label>
              <div className="sm:col-span-2">
                <button type="submit" className="rounded-full bg-coral px-6 py-2.5 text-sm font-bold text-white transition hover:bg-teal">
                  Save
                </button>
              </div>
            </form>
          </section>
        </div>

        <div className="space-y-5">
          <section className="rounded-2xl border border-border bg-white p-5 text-sm">
            <h2 className="mb-3 font-heading text-lg font-bold text-ink">Payment</h2>
            <div className="flex items-center gap-2">
              <StatusBadge status={order.status} />
              <span className="uppercase text-ink-muted">{order.paymentMethod}</span>
            </div>
            {order.upiReference ? (
              <p className="mt-2 text-ink-soft">
                Customer&apos;s UPI reference (UTR):{" "}
                <span className="break-all font-mono font-bold text-ink">{order.upiReference}</span>
              </p>
            ) : order.paymentMethod === "upi" && order.status === "created" ? (
              <p className="mt-2 text-ink-muted">Customer hasn&apos;t entered a UTR yet.</p>
            ) : (
              paymentRef && <p className="mt-2 break-all font-mono text-xs text-ink-soft">{paymentRef}</p>
            )}
            {order.paymentMethod === "upi" && order.status === "created" && (
              <p className="mt-2 text-xs text-ink-muted">
                Check your UPI app or bank statement for ₹{order.amount.toLocaleString("en-IN")} with this
                reference before marking it paid.
              </p>
            )}
            {["upi", "cod"].includes(order.paymentMethod) && order.status !== "paid" && (
              <form action={markPaidAction} className="mt-3">
                <input type="hidden" name="id" value={order.id} />
                <button type="submit" className="rounded-full border border-teal px-4 py-1.5 text-xs font-bold text-[#00686a] hover:bg-teal/10">
                  Payment received: mark paid
                </button>
              </form>
            )}
            <p className="mt-3 text-ink-muted">Placed {formatAdminDate(order.createdAt)}</p>
            <p className="text-ink-muted">Updated {formatAdminDate(order.updatedAt)}</p>
          </section>

          <section className="rounded-2xl border border-border bg-white p-5 text-sm">
            <h2 className="mb-3 font-heading text-lg font-bold text-ink">Customer</h2>
            <p className="font-semibold text-ink">{order.fullName}</p>
            <p>
              <a href={`tel:${order.phone}`} className="text-blue hover:underline">{order.phone}</a>
            </p>
            <p>
              <a href={`mailto:${order.email}`} className="break-all text-blue hover:underline">{order.email}</a>
            </p>
            <h3 className="mt-4 font-semibold text-ink">Ship to</h3>
            <address className="not-italic text-ink-soft">
              {order.addressLine1}
              {order.addressLine2 && <><br />{order.addressLine2}</>}
              <br />
              {order.city}, {order.state} - {order.pincode}
              {order.poBox && <><br />PO Box {order.poBox}</>}
            </address>
          </section>
        </div>
      </div>
    </>
  );
}
