import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { computeShipping } from "@/data/shipping";
import { quoteShipping } from "@/lib/shipping-quote";
import { parseCourier } from "@/lib/shiprocket";

const CART = [{ slug: "dosa-rice", variantId: "2kg", quantity: 1 }];

describe("parseCourier", () => {
  it("reads Shiprocket's rate and rounds up to whole rupees", () => {
    expect(
      parseCourier({ courier_name: "Delhivery Surface", rate: "84.5", estimated_delivery_days: "4" }, false),
    ).toEqual({ courier: "Delhivery Surface", cost: 85, etaDays: 4 });
  });

  it("charges freight plus the COD fee when that is more than the rate", () => {
    expect(
      parseCourier({ courier_name: "Xpressbees", rate: 70, freight_charge: 70, cod_charges: 35 }, true),
    ).toMatchObject({ cost: 105 });
  });

  it("ignores the COD fee on prepaid orders", () => {
    expect(
      parseCourier({ courier_name: "Xpressbees", rate: 70, freight_charge: 70, cod_charges: 35 }, false),
    ).toMatchObject({ cost: 70 });
  });

  it("skips couriers without a name or a price", () => {
    expect(parseCourier({ courier_name: "", rate: 50 }, false)).toBeNull();
    expect(parseCourier({ courier_name: "DTDC", rate: "n/a" }, false)).toBeNull();
  });
});

describe("quoteShipping", () => {
  const env = { ...process.env };

  beforeEach(() => {
    process.env.SHIPROCKET_EMAIL = "api@example.com";
    process.env.SHIPROCKET_PASSWORD = "secret";
    process.env.SHIPROCKET_PICKUP_PINCODE = "686001";
  });

  afterEach(() => {
    process.env = { ...env };
    vi.unstubAllGlobals();
  });

  function stubShiprocket(couriers: Record<string, unknown>[], status = 200) {
    const fetchMock = vi.fn(async (url: string | URL) => {
      if (String(url).includes("/auth/login")) {
        return new Response(JSON.stringify({ token: "t" }), { status: 200 });
      }
      return new Response(
        JSON.stringify({ data: { available_courier_companies: couriers } }),
        { status },
      );
    });
    vi.stubGlobal("fetch", fetchMock);
    return fetchMock;
  }

  it("picks the cheapest live courier", async () => {
    stubShiprocket([
      { courier_name: "Blue Dart", rate: 210 },
      { courier_name: "Delhivery Surface", rate: 78, estimated_delivery_days: 5 },
      { courier_name: "DTDC", rate: 95 },
    ]);
    const quote = await quoteShipping(CART, "Karnataka", "560001", false);
    expect(quote).toMatchObject({ courier: "Delhivery Surface", cost: 78, etaDays: 5, source: "live" });
  });

  it("asks Shiprocket for COD rates on cash-on-delivery orders", async () => {
    const fetchMock = stubShiprocket([{ courier_name: "Ekart", rate: 60 }]);
    await quoteShipping(CART, "Kerala", "682001", true);
    const rateCall = fetchMock.mock.calls.map(([url]) => String(url)).find((u) => u.includes("serviceability"));
    expect(rateCall).toContain("cod=1");
    expect(rateCall).toContain("pickup_postcode=686001");
    expect(rateCall).toContain("delivery_postcode=682001");
  });

  it("falls back to the rate table when Shiprocket fails", async () => {
    stubShiprocket([], 500);
    const quote = await quoteShipping(CART, "Delhi", "110001", false);
    const estimate = computeShipping(CART, "Delhi")!;
    expect(quote).toMatchObject({ courier: estimate.courier, cost: estimate.cost, source: "estimate" });
  });

  it("falls back when no courier serves the pincode", async () => {
    stubShiprocket([]);
    expect(await quoteShipping(CART, "Ladakh", "194101", false)).toMatchObject({ source: "estimate" });
  });

  it("does not call Shiprocket when it is not configured", async () => {
    delete process.env.SHIPROCKET_EMAIL;
    const fetchMock = stubShiprocket([{ courier_name: "Ekart", rate: 1 }]);
    expect(await quoteShipping(CART, "Kerala", "682002", false)).toMatchObject({ source: "estimate" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("uses the rate table until a pincode is entered", async () => {
    const fetchMock = stubShiprocket([{ courier_name: "Ekart", rate: 1 }]);
    expect(await quoteShipping(CART, "Kerala", undefined, false)).toMatchObject({ source: "estimate" });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
