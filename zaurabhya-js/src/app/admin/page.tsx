import Link from "next/link";
import {
  AdminBanner,
  AdminHeader,
  StatusBadge,
  formatAdminDate,
  formatInr,
} from "@/components/admin/AdminChrome";
import { requireAdmin } from "@/lib/admin/auth";
import { FULFILLMENT_STATUSES, listOrders, type OrderSummary } from "@/lib/orders";

const PAGE_SIZE = 25;

const FILTERS = {
  all: { label: "All", match: () => true },
  "to-ship": {
    label: "To ship",
    match: (o: OrderSummary) =>
      (o.status === "paid" || o.paymentMethod === "cod") &&
      ["pending", "packed"].includes(o.fulfillment ?? "pending"),
  },
  verify: {
    label: "UPI to verify",
    match: (o: OrderSummary) => o.status === "created" && Boolean(o.upiReference),
  },
  unpaid: { label: "Unpaid", match: (o: OrderSummary) => o.status === "created" },
  failed: { label: "Payment failed", match: (o: OrderSummary) => o.status === "failed" },
  ...Object.fromEntries(
    FULFILLMENT_STATUSES.filter((s) => s !== "pending").map((s) => [
      s,
      { label: s[0].toUpperCase() + s.slice(1), match: (o: OrderSummary) => o.fulfillment === s },
    ]),
  ),
} as Record<string, { label: string; match: (o: OrderSummary) => boolean }>;

export default async function AdminOrdersPage(props: PageProps<"/admin">) {
  await requireAdmin();
  const params = await props.searchParams;
  const filterKey = typeof params.filter === "string" && params.filter in FILTERS ? params.filter : "all";
  const query = typeof params.q === "string" ? params.q.trim().toLowerCase() : "";
  const page = Math.max(1, Number(params.page) || 1);

  const all = await listOrders();
  const filtered = all.filter(
    (o) =>
      FILTERS[filterKey].match(o) &&
      (!query ||
        [o.orderNumber, o.fullName, o.phone, o.email, o.pincode, o.city]
          .join(" ")
          .toLowerCase()
          .includes(query)),
  );
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const shown = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const confirmed = all.filter((o) => o.status === "paid" || o.paymentMethod === "cod");
  const live = confirmed.filter((o) => o.fulfillment !== "cancelled");
  const toShip = all.filter(FILTERS["to-ship"].match).length;
  const toVerify = all.filter(FILTERS.verify.match).length;
  const stats = [
    { label: "Orders", value: String(all.length) },
    { label: "Confirmed revenue", value: formatInr(live.reduce((sum, o) => sum + o.amount, 0)) },
    { label: "To ship", value: String(toShip) },
    { label: "Unpaid / failed", value: String(all.length - confirmed.length) },
  ];

  const href = (nextFilter: string, nextPage = 1) => {
    const search = new URLSearchParams();
    if (nextFilter !== "all") search.set("filter", nextFilter);
    if (query) search.set("q", query);
    if (nextPage > 1) search.set("page", String(nextPage));
    const text = search.toString();
    return text ? `/admin?${text}` : "/admin";
  };

  return (
    <>
      <AdminHeader title="Orders" />
      <AdminBanner notice={params.notice} error={params.error} />

      {toVerify > 0 && (
        <Link
          href={href("verify")}
          className="mb-5 block rounded-xl border border-[#e6c200] bg-[#fff8dc] px-4 py-3 text-sm font-bold text-ink"
        >
          {toVerify} UPI payment{toVerify === 1 ? "" : "s"} waiting for you to verify &rarr;
        </Link>
      )}

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-border bg-white px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{stat.label}</p>
            <p className="mt-1 font-heading text-2xl font-bold text-ink">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-bold">
        {Object.entries(FILTERS).map(([key, { label }]) => (
          <Link
            key={key}
            href={href(key)}
            className={`rounded-full border px-3 py-1.5 ${
              key === filterKey
                ? "border-teal bg-teal text-teal-foreground"
                : "border-border bg-white text-ink-soft hover:border-teal"
            }`}
          >
            {label}
          </Link>
        ))}
        <form action="/admin" className="ml-auto flex gap-2">
          {filterKey !== "all" && <input type="hidden" name="filter" value={filterKey} />}
          <input
            name="q"
            defaultValue={query}
            placeholder="Search name, phone, order no."
            aria-label="Search orders"
            className="w-56 rounded-full border border-border bg-white px-3 py-1.5 text-sm font-normal outline-none focus:border-teal"
          />
        </form>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-white">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="border-b border-border bg-cream text-xs uppercase tracking-wide text-ink-muted">
            <tr>
              {["Order", "Date", "Customer", "Items", "Total", "Payment", "Status", "Ship to"].map(
                (heading) => (
                  <th key={heading} className="px-3 py-3 font-bold">
                    {heading}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {shown.map((order) => (
              <tr key={order.id} className="align-top">
                <td className="px-3 py-3">
                  <Link
                    href={`/admin/orders/${order.id}`}
                    className="whitespace-nowrap font-bold text-blue underline-offset-2 hover:underline"
                  >
                    {order.orderNumber}
                  </Link>
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-ink-soft">
                  {formatAdminDate(order.createdAt)}
                </td>
                <td className="px-3 py-3">
                  <p className="font-semibold text-ink">{order.fullName}</p>
                  <p className="text-ink-soft">{order.phone}</p>
                </td>
                <td className="px-3 py-3 text-ink-soft">
                  {order.items.reduce((sum, item) => sum + item.quantity, 0)} pack
                  {order.items.reduce((sum, item) => sum + item.quantity, 0) === 1 ? "" : "s"}
                </td>
                <td className="whitespace-nowrap px-3 py-3 font-bold">{formatInr(order.amount)}</td>
                <td className="px-3 py-3">
                  <StatusBadge status={order.status} />
                  <p className="mt-1 text-xs uppercase text-ink-muted">{order.paymentMethod}</p>
                  {order.status === "created" && order.upiReference && (
                    <p className="font-mono text-xs text-ink-soft">UTR {order.upiReference}</p>
                  )}
                </td>
                <td className="px-3 py-3">
                  <StatusBadge status={order.fulfillment ?? "pending"} />
                </td>
                <td className="px-3 py-3 text-ink-soft">
                  {order.city}, {order.state} - {order.pincode}
                </td>
              </tr>
            ))}
            {shown.length === 0 && (
              <tr>
                <td colSpan={8} className="px-3 py-10 text-center text-ink-muted">
                  No orders match.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-ink-soft">
        <span>
          {filtered.length} order{filtered.length === 1 ? "" : "s"} &middot; page {page} of {pages}
        </span>
        <span className="flex gap-4 font-semibold">
          {page > 1 && <Link href={href(filterKey, page - 1)}>&larr; Newer</Link>}
          {page < pages && <Link href={href(filterKey, page + 1)}>Older &rarr;</Link>}
        </span>
      </div>
    </>
  );
}
