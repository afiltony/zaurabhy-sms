import { mkdir, appendFile, readFile } from "fs/promises";
import path from "path";
import type { CartItem } from "@/lib/cart-context";

const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.jsonl");

export type OrderStatus = "created" | "paid" | "failed";
/** New orders are always "upi"; the others remain for older saved orders. */
export type PaymentMethod = "upi" | "razorpay" | "payu" | "cod";

/** Packing and delivery progress, set by hand in /admin. Separate from payment status. */
export const FULFILLMENT_STATUSES = [
  "pending",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
] as const;
export type FulfillmentStatus = (typeof FULFILLMENT_STATUSES)[number];

export type OrderRecord = {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  itemsSubtotal: number;
  shippingCost: number;
  courier: string;
  /** Grand total actually charged: itemsSubtotal + shippingCost. */
  amount: number;
  currency: "INR";
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  poBox?: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  payuTxnId?: string;
  payuPaymentId?: string;
  /** 12-digit UPI reference the customer reported after paying. */
  upiReference?: string;
  fulfillment?: FulfillmentStatus;
  trackingNumber?: string;
  adminNote?: string;
  updatedAt: string;
};

/** An order's latest state plus when it was first placed. */
export type OrderSummary = OrderRecord & { createdAt: string };

async function appendOrderEvent(record: OrderRecord) {
  await mkdir(DATA_DIR, { recursive: true });
  const line = `${JSON.stringify({ ...record, updatedAt: new Date().toISOString() })}\n`;
  await appendFile(ORDERS_FILE, line, "utf8");
}

async function readOrderEvents(): Promise<OrderRecord[]> {
  let content: string;
  try {
    content = await readFile(ORDERS_FILE, "utf8");
  } catch {
    return [];
  }
  return content
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => JSON.parse(line) as OrderRecord);
}

export async function getNextOrderNumber(): Promise<string> {
  // One past the highest number used so far. Counting lines would skip numbers,
  // because every admin update appends another line for the same order.
  let highest = 0;
  for (const record of await readOrderEvents()) {
    const n = Number(record.orderNumber?.match(/^ORD-(\d+)$/)?.[1]);
    if (n > highest) highest = n;
  }
  return `ORD-${String(highest + 1).padStart(4, "0")}`;
}

/** Every order at its latest state, newest first. */
export async function listOrders(): Promise<OrderSummary[]> {
  const orders = new Map<string, OrderSummary>();
  for (const record of await readOrderEvents()) {
    const createdAt = orders.get(record.id)?.createdAt ?? record.updatedAt;
    orders.set(record.id, { ...record, createdAt });
  }
  return [...orders.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getOrderSummary(id: string): Promise<OrderSummary | null> {
  return (await listOrders()).find((order) => order.id === id) ?? null;
}

/** Admin edits and the customer's UPI reference. Payment status is never set from the browser. */
export async function updateOrder(
  id: string,
  patch: Partial<Pick<OrderRecord, "status" | "fulfillment" | "trackingNumber" | "adminNote" | "upiReference">>,
) {
  const existing = await getOrder(id);
  if (!existing) throw new Error(`Order ${id} not found`);
  const updated: OrderRecord = { ...existing, ...patch };
  await appendOrderEvent(updated);
  return updated;
}

export async function createOrder(
  record: Omit<OrderRecord, "status" | "updatedAt">,
) {
  const order: OrderRecord = { ...record, status: "created", updatedAt: "" };
  await appendOrderEvent(order);
  return order;
}

export async function updateOrderStatus(
  id: string,
  patch: Partial<OrderRecord> & { status: OrderStatus },
) {
  const existing = await getOrder(id);
  if (!existing) throw new Error(`Order ${id} not found`);
  const updated: OrderRecord = { ...existing, ...patch };
  await appendOrderEvent(updated);
  return updated;
}

export async function getOrder(id: string): Promise<OrderRecord | null> {
  let content: string;
  try {
    content = await readFile(ORDERS_FILE, "utf8");
  } catch {
    return null;
  }

  let latest: OrderRecord | null = null;
  for (const line of content.split("\n")) {
    if (!line.trim()) continue;
    const record: OrderRecord = JSON.parse(line);
    if (record.id === id) latest = record;
  }
  return latest;
}

/** Matches ignoring hyphens, since payment gateway transaction IDs may strip them. */
export async function getOrderByOrderNumber(
  orderNumber: string,
): Promise<OrderRecord | null> {
  let content: string;
  try {
    content = await readFile(ORDERS_FILE, "utf8");
  } catch {
    return null;
  }

  const target = orderNumber.replace(/-/g, "").toLowerCase();
  let latest: OrderRecord | null = null;
  for (const line of content.split("\n")) {
    if (!line.trim()) continue;
    const record: OrderRecord = JSON.parse(line);
    if (record.orderNumber?.replace(/-/g, "").toLowerCase() === target) {
      latest = record;
    }
  }
  return latest;
}

export async function getOrderByRazorpayOrderId(
  razorpayOrderId: string,
): Promise<OrderRecord | null> {
  let content: string;
  try {
    content = await readFile(ORDERS_FILE, "utf8");
  } catch {
    return null;
  }

  let latest: OrderRecord | null = null;
  for (const line of content.split("\n")) {
    if (!line.trim()) continue;
    const record: OrderRecord = JSON.parse(line);
    if (record.razorpayOrderId === razorpayOrderId) latest = record;
  }
  return latest;
}
