import type { Metadata } from "next";
import Link from "next/link";
import { withSiteKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Shipping & Returns Policy",
  description:
    "Where ZAURABHYA ships, how shipping charges are calculated, and how returns and refunds work for Kerala rice and Malabar tamarind orders.",
  keywords: withSiteKeywords("ZAURABHYA shipping policy", "Kerala rice delivery"),
  alternates: { canonical: "/shipping-policy" },
};

const LAST_UPDATED = "1 December 2026";

const LINK_CLASS = "font-semibold text-teal hover:underline";

export default function ShippingPolicyPage() {
  return (
    <div className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold text-coral">Legal</p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
          Shipping &amp; Returns Policy
        </h1>
        <p className="mt-3 text-sm text-ink-muted">
          Last updated: {LAST_UPDATED}
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-ink-soft sm:text-base">
          <Section title="1. Where we ship">
            <p>
              We ship orders placed on www.zaurabhya.com to addresses across
              India. For delivery outside India, please send an{" "}
              <Link href="/#export" className={LINK_CLASS}>
                export enquiry
              </Link>
              .
            </p>
          </Section>

          <Section title="2. Shipping charges">
            <p>
              Shipping is added to the product price. The charge depends on
              the weight and size of your order and the state we are
              delivering to, and we show it along with the order total before
              you pay.
            </p>
          </Section>

          <Section title="3. Dispatch and delivery">
            <p>
              Orders are sent by courier or parcel service. Prepaid orders
              are processed for dispatch once your payment is confirmed.
              Delivery time depends on your location and the courier. For an
              estimate for your pincode, please contact us before you order.
            </p>
          </Section>

          <Section title="4. Payment and Cash on Delivery">
            <p>
              You can pay online by card, UPI, net banking or wallet, or
              choose Cash on Delivery where it is offered. The payment
              methods available for your order are shown at checkout.
            </p>
          </Section>

          <Section title="5. Delivery address">
            <p>
              Please check your address, pincode, and phone number carefully
              before you confirm your order. If you notice a mistake, contact
              us as soon as possible. We may not be able to change the address
              once the order has been dispatched.
            </p>
          </Section>

          <Section title="6. Delayed or missing orders">
            <p>
              Weather, holidays, and courier delays can affect delivery. If
              your order is late, or is marked as delivered but has not
              reached you, contact us with your order number and we will look
              into it with the courier.
            </p>
          </Section>

          <Section title="7. Returns and refunds">
            <p>
              As our products are food, we do not accept change-of-mind
              returns after an order has been packed or shipped. If your order
              arrives damaged, defective, spoiled, or different from what you
              ordered, contact us within 48 hours of delivery with your order
              number, a description of the issue, and clear photos of the
              product, packaging, and shipping label. Once verified, we will
              arrange a replacement or refund at no additional cost to you.
            </p>
            <p className="mt-3">
              Approved refunds typically reflect within 5–10 business days.
              See our full{" "}
              <Link href="/return-policy" className={LINK_CLASS}>
                Return Policy
              </Link>{" "}
              for details.
            </p>
          </Section>

          <Section title="8. Amazon, wholesale, and export orders">
            <p>
              Purchases made on Amazon or another marketplace follow that
              marketplace&apos;s shipping and return terms. Wholesale and
              export shipments follow the terms agreed in your quotation or
              invoice.
            </p>
          </Section>

          <Section title="9. Contact us">
            <p>
              VIMATONS SIGNS (OPC) PVT LTD, Lake Parampil, Thengana,
              Changanassery, Kottayam, Kerala, India. Email{" "}
              <a href="mailto:info@zaurabhya.com" className={LINK_CLASS}>
                info@zaurabhya.com
              </a>
              , call{" "}
              <a href="tel:+917356796946" className={LINK_CLASS}>
                +91 73567 96946
              </a>
              , or use our{" "}
              <Link href="/contact" className={LINK_CLASS}>
                contact page
              </Link>
              .
            </p>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-2 font-heading text-lg font-bold text-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}
