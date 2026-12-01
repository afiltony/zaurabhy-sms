import type { Metadata } from "next";
import Link from "next/link";
import { withSiteKeywords } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How ZAURABHYA collects, uses, shares, and protects your personal information when you visit our website or place an order.",
  keywords: withSiteKeywords("ZAURABHYA privacy policy"),
  alternates: { canonical: "/privacy-policy" },
};

const LAST_UPDATED = "1 December 2026";

const LINK_CLASS = "font-semibold text-teal hover:underline";

export default function PrivacyPolicyPage() {
  return (
    <div className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold text-coral">Legal</p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-ink-muted">
          Last updated: {LAST_UPDATED}
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-ink-soft sm:text-base">
          <Section title="1. Who we are">
            <p>
              ZAURABHYA is operated by VIMATONS SIGNS (OPC) PVT LTD, Lake
              Parampil, Thengana, Changanassery, Kottayam, Kerala, India
              (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;). This
              policy explains how we handle your personal information when
              you use www.zaurabhya.com, place an order, or contact us.
            </p>
          </Section>

          <Section title="2. Information we collect">
            <p>You give us the following information when you use our forms:</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>
                <strong>Orders and pre-bookings:</strong> your name, phone
                number, email, delivery address, PO Box (for Cash on
                Delivery), GST number (if you provide one), and the products
                you order.
              </li>
              <li>
                <strong>Contact messages:</strong> your name, email, phone
                number (optional), and message.
              </li>
              <li>
                <strong>Wholesale, export, and dealer enquiries:</strong>{" "}
                contact and business details such as your name or business
                name, email, phone number, location, business type,
                requirements, GST number, and import licence, depending on
                the form.
              </li>
              <li>
                <strong>Payments:</strong> the payment method, status, and
                transaction reference, including the UPI reference you enter
                for a pre-booking.
              </li>
            </ul>
            <p className="mt-3">
              We and our service providers also receive technical information
              when you visit, such as your IP address, browser and device
              type, and the pages you view.
            </p>
          </Section>

          <Section title="3. How we use your information">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>To process, deliver, and support your orders, including returns and refunds.</li>
              <li>To confirm payments and send you order updates.</li>
              <li>To reply to your messages and enquiries.</li>
              <li>To keep the website secure, prevent fraud and misuse, and fix errors.</li>
              <li>To measure and improve our advertising.</li>
              <li>To meet our tax, accounting, and other legal obligations.</li>
            </ul>
          </Section>

          <Section title="4. Payments">
            <p>
              Online payments are processed by Razorpay or PayU under their
              own privacy policies, and UPI payments for pre-bookings are made
              in your own UPI app. You enter card and net banking details with
              the payment provider. We do not store your card number, CVV, UPI
              PIN, or net banking password.
            </p>
          </Section>

          <Section title="5. Cookies and similar technologies">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Browser storage:</strong> we store your cart, and the
                progress of a pre-booking, in your browser so that they are
                not lost as you move between pages.
              </li>
              <li>
                <strong>Google Tag Manager and Google Ads:</strong> we use
                these to measure and improve our advertising. Google may set
                cookies or use similar technologies and receive information
                about your visit, such as your IP address and the pages you
                view. See{" "}
                <a
                  href="https://policies.google.com/technologies/partner-sites"
                  className={LINK_CLASS}
                >
                  how Google uses information from sites that use its services
                </a>
                .
              </li>
              <li>
                <strong>Payment providers:</strong> Razorpay and PayU may set
                cookies during checkout to process payments and prevent fraud.
              </li>
            </ul>
            <p className="mt-3">
              You can block or delete cookies and stored data in your browser
              settings, although the cart and checkout may then not work. You
              can manage personalised Google ads in{" "}
              <a href="https://myadcenter.google.com/" className={LINK_CLASS}>
                Google My Ad Center
              </a>
              .
            </p>
          </Section>

          <Section title="6. Who we share it with">
            <p>We share only what is needed, with:</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>Payment providers, to process payments and refunds.</li>
              <li>Courier and delivery companies, to deliver your order.</li>
              <li>Hosting and email providers, to run our website and send messages.</li>
              <li>Google, as described in section 5.</li>
              <li>Professional advisers, and government or law enforcement authorities where the law requires it.</li>
            </ul>
            <p className="mt-3">
              We do not sell your personal information. Some of these
              providers may process information outside India, subject to
              applicable law.
            </p>
          </Section>

          <Section title="7. How long we keep it">
            <p>
              We keep personal information only for as long as we need it for
              the purposes above. Order and payment records are kept for as
              long as tax and accounting laws require.
            </p>
          </Section>

          <Section title="8. Security">
            <p>
              We use reasonable safeguards to protect your information,
              including encrypted (HTTPS) connections and sign-in protection
              for order administration. No website or method of transmission
              is completely secure, so we cannot guarantee absolute security.
            </p>
          </Section>

          <Section title="9. Your rights">
            <p>
              Subject to applicable law, including India&apos;s Digital
              Personal Data Protection Act, 2023 as it comes into force, you
              may ask us to:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>Tell you what personal information we hold about you.</li>
              <li>Correct, complete, or update it.</li>
              <li>Delete it, unless the law requires us to keep it.</li>
              <li>Stop using it where we rely on your consent, which you may withdraw at any time.</li>
              <li>Address a complaint about how we handle it.</li>
            </ul>
            <p className="mt-3">
              To make a request, email{" "}
              <a href="mailto:info@zaurabhya.com" className={LINK_CLASS}>
                info@zaurabhya.com
              </a>
              . We may need to verify your identity first. If we do not
              resolve your complaint, you may approach the Data Protection
              Board of India where the law allows.
            </p>
          </Section>

          <Section title="10. Children">
            <p>
              Our website is not intended for anyone under 18, and we do not
              knowingly collect their personal information. If you believe a
              child has given us information, please contact us so that we can
              delete it.
            </p>
          </Section>

          <Section title="11. Other websites">
            <p>
              Our website links to other sites, such as Amazon. Purchases and
              information you provide there are covered by that site&apos;s
              own privacy policy.
            </p>
          </Section>

          <Section title="12. Changes to this policy">
            <p>
              We may update this policy from time to time. The latest version
              will always be on this page, with the date it was last updated.
            </p>
          </Section>

          <Section title="13. Contact us">
            <p>
              For privacy questions, requests, or complaints, email{" "}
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
