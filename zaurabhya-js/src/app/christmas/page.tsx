import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { CHRISTMAS_PHOTOS, CHRISTMAS_PRODUCTS } from "@/data/christmas";
import { withSiteKeywords } from "@/lib/seo";

const title = "Kerala Christmas Appam: Recipe, Rice & Kudam Puli";
const description =
  "Make Kerala appam for Christmas breakfast and red meen curry for lunch. Easy steps, with Zaurabhya appam rice 2 kg and smoked kudam puli 250 g on Amazon.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/christmas" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "ZAURABHYA",
    title,
    description,
    url: "/christmas",
    images: [{ url: CHRISTMAS_PHOTOS.stew.src, alt: CHRISTMAS_PHOTOS.stew.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [CHRISTMAS_PHOTOS.stew.src],
  },
  keywords: withSiteKeywords(
    "kerala appam rice",
    "appam rice",
    "rice for appam",
    "palappam rice",
    "vellayappam rice",
    "christmas appam",
    "kerala christmas breakfast",
    "appam and stew",
    "kerala kudam puli",
    "christmas meen curry",
    "kerala christmas fish curry",
  ),
};

const [rice, puli] = CHRISTMAS_PRODUCTS;

const APPAM_STEPS = [
  "Soak 2 cups of rice for 4–6 hours.",
  "Grind smooth with grated coconut and a little cooked rice.",
  "Stir in yeast and sugar, then ferment for about 8 hours.",
  "Pour a ladle into a hot appachatti, swirl, cover and cook until the centre is soft and the edges are crisp.",
];

const PULI_STEPS = [
  "Rinse 2–3 pieces of kudam puli.",
  "Soak for 10 minutes in warm water.",
  "Add the pieces and their water to the curry as it simmers.",
];

export default function ChristmasPage() {
  return (
    <div className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="mb-2.5 text-xs font-bold tracking-[0.2em] text-coral">
              CHRISTMAS 2026
            </p>
            <h1 className="font-heading text-4xl font-bold text-ink sm:text-5xl">
              Christmas morning appam
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">
              Lacy appam with stew for breakfast, red meen curry for lunch. Start
              with Kuttanadu raw rice and smoked kudam puli from Zaurabhya.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <AmazonButton href={rice.amazonUrl} label="Buy appam rice on Amazon" />
              <AmazonButton href={puli.amazonUrl} label="Buy kudam puli on Amazon" />
            </div>
          </div>
          <Photo photo={CHRISTMAS_PHOTOS.stew} preload />
        </header>

        <section className="mt-16">
          <h2 className="font-heading text-3xl font-bold text-ink">
            For your Christmas table
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {CHRISTMAS_PRODUCTS.map((product) => (
              <article
                key={product.amazonUrl}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-white"
              >
                <div className="grid grid-cols-2">
                  {product.images.map((image) => (
                    <div key={image.src} className="relative aspect-square">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 768px) 25vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-heading text-xl font-bold text-ink">
                    {product.name}, {product.size}
                  </h3>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-soft marker:text-teal">
                    {product.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {product.note && (
                    <p className="mt-3 text-sm text-ink-muted">{product.note}</p>
                  )}
                  <div className="mt-auto pt-5">
                    <AmazonButton
                      href={product.amazonUrl}
                      label={`Buy ${product.size} on Amazon`}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink-muted">
            See Amazon for the current price, offers and delivery date.
          </p>
        </section>

        <Recipe
          title="How to make Kerala appam"
          steps={APPAM_STEPS}
          footer="Serve hot with chicken or vegetable stew."
          photo={CHRISTMAS_PHOTOS.pan}
        />
        <Recipe
          title="Kudam puli for Christmas meen curry"
          steps={PULI_STEPS}
          footer="2–3 pieces are enough for a fish curry for 4."
          photo={CHRISTMAS_PHOTOS.curry}
        />

        <p className="mt-14 border-t border-border pt-5 text-xs leading-relaxed text-ink-muted">
          Food photos are serving suggestions, cropped and resized. Credits:{" "}
          {Object.values(CHRISTMAS_PHOTOS).map((photo, index) => (
            <span key={photo.src}>
              {index > 0 && "; "}
              <a href={photo.source} className="underline">
                {photo.alt}
              </a>{" "}
              by {photo.author},{" "}
              <a href={photo.licenseUrl} className="underline">
                {photo.license}
              </a>
            </span>
          ))}
          .
        </p>
      </div>
    </div>
  );
}

function AmazonButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal"
    >
      {label}
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

function Photo({
  photo,
  preload = false,
}: {
  photo: { src: string; alt: string };
  preload?: boolean;
}) {
  return (
    <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        preload={preload}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover"
      />
    </div>
  );
}

function Recipe({
  title,
  steps,
  footer,
  photo,
}: {
  title: string;
  steps: string[];
  footer: string;
  photo: { src: string; alt: string };
}) {
  return (
    <section className="mt-16 grid items-center gap-8 md:grid-cols-2">
      <Photo photo={photo} />
      <div>
        <h2 className="font-heading text-3xl font-bold text-ink">{title}</h2>
        <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-base leading-relaxed text-ink-soft marker:font-bold marker:text-coral">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="mt-4 text-base text-ink-muted">{footer}</p>
      </div>
    </section>
  );
}
