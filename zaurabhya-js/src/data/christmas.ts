const COMMONS = "https://commons.wikimedia.org/wiki/File:";

export type ChristmasProduct = {
  name: string;
  size: string;
  amazonUrl: string;
  images: { src: string; alt: string }[];
  points: string[];
  note?: string;
};

export const CHRISTMAS_PRODUCTS: ChristmasProduct[] = [
  {
    name: "Kerala Appam Rice",
    size: "2 kg",
    amazonUrl: "https://www.amazon.in/dp/B0GYFWTL2Q",
    images: [
      {
        src: "/products/2-kg-appam-rice.jpg",
        alt: "Two 1 kg packs of Zaurabhya Kerala raw rice for appam, dosa and idli",
      },
      { src: "/products/raw-rice-loose.jpg", alt: "Zaurabhya Kerala raw rice in a bowl" },
    ],
    points: [
      "Kuttanadu raw rice (pachari) for soft-centred, lacy palappam and vellayappam",
      "Grinds smooth and ferments well",
      "Also makes crispy dosa, soft idli and uttapam",
      "Resealable pack, packed in Changanassery, Kerala",
    ],
    note: "The pack is labelled “Dosa Rice”. It is the raw rice to use for appam.",
  },
  {
    name: "Kerala Kudam Puli (Malabar Tamarind)",
    size: "250 g",
    amazonUrl: "https://www.amazon.in/dp/B0GSQJWZJT",
    images: [
      { src: "/products/kudam-puli.jpg", alt: "Zaurabhya smoked Malabar tamarind, 250 g pouch" },
      {
        src: "/products/malabar-tamarind-high-oil-content.jpg",
        alt: "Close-up of black, smoked kudam puli pieces",
      },
    ],
    points: [
      "Sun-dried and wood-smoked, for red Kottayam-style fish curry",
      "Soft, oil-rich black pieces; 2–3 pieces sour a curry for 4",
      "Also good in prawn, duck and vegetable curries",
      "No preservatives or added colours",
    ],
  },
];

/** Freely licensed food photos; the licences require the credits shown on the page. */
export const CHRISTMAS_PHOTOS = {
  stew: {
    src: "/christmas/appam-stew.jpg",
    alt: "Kerala stew in coconut milk served with appam",
    author: "Sudiptorana",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: `${COMMONS}Massa_Stew_with_Appam.jpg`,
  },
  pan: {
    src: "/christmas/appam-pan.jpg",
    alt: "Appam cooking in an appachatti",
    author: "Ranjithsiji",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    source: `${COMMONS}Appam_(hoppers)_from_Kerala,_India.jpg`,
  },
  curry: {
    src: "/christmas/kerala-fish-curry.jpg",
    alt: "Red Kerala fish curry",
    author: "Samphotography",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: `${COMMONS}Fish_Curry_Kerala.jpg`,
  },
};
