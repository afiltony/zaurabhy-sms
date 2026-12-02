import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/lib/cart-context";
import { REGIONAL_BREAKFAST_KEYWORDS, SITE_KEYWORDS, SITE_URL } from "@/lib/seo";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: {
    google: "l7143GLG8QPsLsOriWK5ejqMIXlN_QzQaCwUxmFiDfQ",
  },
  title: {
    default: "ZAURABHYA | Premium Kerala Rice & Malabar Tamarind, Farm Direct",
    template: "%s | ZAURABHYA",
  },
  description:
    "ZAURABHYA high-fiber Kerala rice for a healthy breakfast — healthy dosa, idli and appam — plus Malabar tamarind (kudampuli), grown on our own farms. FSSAI certified.",
  keywords: [...SITE_KEYWORDS, ...REGIONAL_BREAKFAST_KEYWORDS],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "ZAURABHYA",
    title: "ZAURABHYA | Premium Kerala Rice & Malabar Tamarind, Farm Direct",
    description:
      "Naturally healthy, farm-fresh, high-fiber Kerala rice and Malabar tamarind, direct from our own farms.",
    images: [{ url: "/logo-zaurabhya.png" }],
  },
  twitter: {
    card: "summary",
    title: "ZAURABHYA | Premium Kerala Rice & Malabar Tamarind, Farm Direct",
    description:
      "Naturally healthy, farm-fresh, high-fiber Kerala rice and Malabar tamarind, direct from our own farms.",
    images: ["/logo-zaurabhya.png"],
  },
};

const GTM_ID = "GTM-5N9RZPHR";

// Google Tag Manager's standard snippet: sends the gtm.js start event, then loads the container.
const googleTagManagerScript = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`;

const googleTagScript = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'AW-18605813366');
`;

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ZAURABHYA",
  url: siteUrl,
  logo: `${siteUrl}/logo-zaurabhya.png`,
  description:
    "Premium high-fiber Kerala rice and Malabar tamarind, direct from our own farms.",
  address: {
    "@type": "PostalAddress",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        {/* Google Tag Manager */}
        <script dangerouslySetInnerHTML={{ __html: googleTagManagerScript }} />
        {/* Google tag (gtag.js) for Google Ads */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-18605813366" />
        <script dangerouslySetInnerHTML={{ __html: googleTagScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-ink">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
