import type { BlogBlock } from "@/data/blog";

/**
 * Languages a blog post can be translated into: the 22 languages of the
 * Eighth Schedule of the Constitution of India, then German, Italian, French
 * and Arabic. English is the original and lives at /blog/[slug].
 */
export const BLOG_LANGUAGES = [
  { code: "as", name: "অসমীয়া", english: "Assamese" },
  { code: "bn", name: "বাংলা", english: "Bengali" },
  { code: "brx", name: "बड़ो", english: "Bodo" },
  { code: "doi", name: "डोगरी", english: "Dogri" },
  { code: "gu", name: "ગુજરાતી", english: "Gujarati" },
  { code: "hi", name: "हिन्दी", english: "Hindi" },
  { code: "kn", name: "ಕನ್ನಡ", english: "Kannada" },
  { code: "ks", name: "کٲشُر", english: "Kashmiri", dir: "rtl" },
  { code: "kok", name: "कोंकणी", english: "Konkani" },
  { code: "mai", name: "मैथिली", english: "Maithili" },
  { code: "ml", name: "മലയാളം", english: "Malayalam" },
  { code: "mni", name: "ꯃꯤꯇꯩꯂꯣꯟ", english: "Manipuri", font: "meetei" },
  { code: "mr", name: "मराठी", english: "Marathi" },
  { code: "ne", name: "नेपाली", english: "Nepali" },
  { code: "or", name: "ଓଡ଼ିଆ", english: "Odia" },
  { code: "pa", name: "ਪੰਜਾਬੀ", english: "Punjabi" },
  { code: "sa", name: "संस्कृतम्", english: "Sanskrit" },
  { code: "sat", name: "ᱥᱟᱱᱛᱟᱲᱤ", english: "Santali", font: "olchiki" },
  { code: "sd", name: "سنڌي", english: "Sindhi", dir: "rtl" },
  { code: "ta", name: "தமிழ்", english: "Tamil" },
  { code: "te", name: "తెలుగు", english: "Telugu" },
  { code: "ur", name: "اردو", english: "Urdu", dir: "rtl" },
  { code: "de", name: "Deutsch", english: "German" },
  { code: "it", name: "Italiano", english: "Italian" },
  { code: "fr", name: "Français", english: "French" },
  { code: "ar", name: "العربية", english: "Arabic", dir: "rtl" },
] as const satisfies readonly BlogLanguage[];

export type BlogLanguage = {
  code: string;
  /** The language's own name for itself, shown in the language picker. */
  name: string;
  english: string;
  dir?: "rtl";
  /** A script most devices lack a font for, loaded on demand. */
  font?: "meetei" | "olchiki";
};

export type BlogLanguageCode = (typeof BLOG_LANGUAGES)[number]["code"];

export function getBlogLanguage(code: string): BlogLanguage | undefined {
  return BLOG_LANGUAGES.find((language) => language.code === code);
}

/** A post translated into one language. Mirrors the English post's text fields. */
export type BlogTranslation = {
  title: string;
  excerpt: string;
  coverAlt: string;
  videoCaption: string;
  /** "← Back to blog" in this language. */
  back: string;
  content: BlogBlock[];
};
