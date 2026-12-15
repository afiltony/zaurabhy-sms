/**
 * Server-side only: the credentials are plain (non NEXT_PUBLIC_) env vars,
 * which Next.js never sends to the browser.
 *
 * Live courier rates from Shiprocket, which compares Delhivery, Blue Dart,
 * DTDC, Xpressbees, Ekart, Shadowfax, Ecom Express, India Post and others.
 *
 * Set SHIPROCKET_EMAIL / SHIPROCKET_PASSWORD (an "API user" created under
 * Settings > API in the Shiprocket panel, not the main login) and
 * SHIPROCKET_PICKUP_PINCODE. Without them every caller gets null and falls
 * back to the built-in rate table.
 */

const API = "https://apiv2.shiprocket.in/v1/external";
// Tokens last 10 days; renew a day early.
const TOKEN_TTL_MS = 9 * 24 * 60 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 8000;
// Checkout asks for a quote, then create-order asks again moments later:
// caching keeps both prices the same and saves an API call.
const RATE_CACHE_TTL_MS = 15 * 60 * 1000;

export type CourierRate = {
  courier: string;
  /** What Shiprocket charges for this shipment, in rupees, rounded up. */
  cost: number;
  /** Estimated days to deliver, when Shiprocket gives one. */
  etaDays?: number;
};

export type RateRequest = {
  deliveryPincode: string;
  weightKg: number;
  dimensionsCm?: { length: number; width: number; height: number };
  cod: boolean;
  /** Order value in rupees, used for insurance and COD limits. */
  declaredValue: number;
};

export function isShiprocketConfigured(): boolean {
  return Boolean(
    process.env.SHIPROCKET_EMAIL &&
      process.env.SHIPROCKET_PASSWORD &&
      /^[0-9]{6}$/.test(process.env.SHIPROCKET_PICKUP_PINCODE ?? ""),
  );
}

let cachedToken: { value: string; expiresAt: number } | null = null;
const rateCache = new Map<string, { rates: CourierRate[]; expiresAt: number }>();

async function request(path: string, init: RequestInit): Promise<Response> {
  return fetch(`${API}${path}`, {
    ...init,
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
}

async function getToken(forceRefresh = false): Promise<string> {
  if (!forceRefresh && cachedToken && cachedToken.expiresAt > Date.now()) {
    return cachedToken.value;
  }
  const response = await request("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: process.env.SHIPROCKET_EMAIL,
      password: process.env.SHIPROCKET_PASSWORD,
    }),
  });
  const body = (await response.json().catch(() => null)) as { token?: string } | null;
  if (!response.ok || !body?.token) {
    throw new Error(`Shiprocket login failed (HTTP ${response.status})`);
  }
  cachedToken = { value: body.token, expiresAt: Date.now() + TOKEN_TTL_MS };
  return body.token;
}

function toNumber(value: unknown): number | undefined {
  const n = typeof value === "string" ? Number.parseFloat(value) : value;
  return typeof n === "number" && Number.isFinite(n) ? n : undefined;
}

type RawCourier = Record<string, unknown>;

/**
 * Shiprocket's field names are not formally documented, so read the price
 * defensively. If the parts (freight + COD fee) add up to more than the
 * headline `rate`, charge the larger figure: overstating shipping by a few
 * rupees is safer than losing money on every COD order.
 */
export function parseCourier(raw: RawCourier, cod: boolean): CourierRate | null {
  const name = typeof raw.courier_name === "string" ? raw.courier_name.trim() : "";
  const rate = toNumber(raw.rate);
  const freight = toNumber(raw.freight_charge);
  const codCharge = cod ? (toNumber(raw.cod_charges) ?? 0) : 0;
  const parts = freight !== undefined ? freight + codCharge : undefined;
  const cost = Math.max(rate ?? 0, parts ?? 0);
  if (!name || cost <= 0) return null;
  const etaDays = toNumber(raw.estimated_delivery_days);
  return { courier: name, cost: Math.ceil(cost), ...(etaDays ? { etaDays } : {}) };
}

/** Every courier Shiprocket offers for this shipment, cheapest first. Null when unavailable. */
export async function getCourierRates(req: RateRequest): Promise<CourierRate[] | null> {
  if (!isShiprocketConfigured()) return null;

  const weight = Math.max(0.5, Math.ceil(req.weightKg * 2) / 2);
  const key = [req.deliveryPincode, weight, req.cod ? 1 : 0, Math.round(req.declaredValue)].join(":");
  const cached = rateCache.get(key);
  if (cached && cached.expiresAt > Date.now()) return cached.rates;

  const params = new URLSearchParams({
    pickup_postcode: process.env.SHIPROCKET_PICKUP_PINCODE!,
    delivery_postcode: req.deliveryPincode,
    weight: String(weight),
    cod: req.cod ? "1" : "0",
    declared_value: String(Math.round(req.declaredValue)),
  });
  if (req.dimensionsCm) {
    params.set("length", String(Math.ceil(req.dimensionsCm.length)));
    params.set("breadth", String(Math.ceil(req.dimensionsCm.width)));
    params.set("height", String(Math.ceil(req.dimensionsCm.height)));
  }

  try {
    let token = await getToken();
    let response = await request(`/courier/serviceability/?${params}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (response.status === 401) {
      token = await getToken(true);
      response = await request(`/courier/serviceability/?${params}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    }
    if (!response.ok) {
      console.error(`Shiprocket rates failed (HTTP ${response.status}) for ${req.deliveryPincode}`);
      return null;
    }
    const body = (await response.json()) as {
      data?: { available_courier_companies?: RawCourier[] };
    };
    const rates = (body.data?.available_courier_companies ?? [])
      .map((raw) => parseCourier(raw, req.cod))
      .filter((rate): rate is CourierRate => rate !== null)
      .sort((a, b) => a.cost - b.cost);

    rateCache.set(key, { rates, expiresAt: Date.now() + RATE_CACHE_TTL_MS });
    return rates;
  } catch (err) {
    console.error("Shiprocket rates unavailable:", err instanceof Error ? err.message : err);
    return null;
  }
}
