import { describe, expect, it } from "vitest";
import { BLOG_POSTS, type BlogBlock } from "@/data/blog";
import { BLOG_LANGUAGES } from "@/data/blog-languages";

const LATIN_SCRIPT = new Set(["de", "it", "fr"]);

/** The post every blog language must cover, quoting the ₹31–32 paddy price. */
const DRUM_SEEDER_SLUG = "kerala-paddy-farmers-drum-seeder-drone-technology";

/** A block's kind and size, so a translation can be checked against the English layout. */
function blockShape(block: BlogBlock): string {
  if (typeof block === "string") return "p";
  if ("heading" in block) return "h";
  if ("list" in block) {
    const items = block.list.map((item) => (typeof item === "string" ? 0 : item.items.length));
    return `${block.ordered ? "ol" : "ul"}:${items.join(",")}`;
  }
  return `table:${block.table.map((row) => row.length).join(",")}`;
}

/** Every piece of reader-visible text inside a block, without its key names. */
function blockText(value: unknown): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(blockText).join(" ");
  if (value && typeof value === "object") return Object.values(value).map(blockText).join(" ");
  return "";
}

for (const post of BLOG_POSTS) {
  if (!post.translations) continue;
  const shape = post.content.map(blockShape);
  const isDrumSeederPost = post.slug === DRUM_SEEDER_SLUG;

  describe(`translations of ${post.slug}`, () => {
    if (isDrumSeederPost) {
      it("covers every blog language", () => {
        expect(Object.keys(post.translations!).sort()).toEqual(
          BLOG_LANGUAGES.map((language) => language.code).sort(),
        );
      });
    }

    for (const [code, translation] of Object.entries(post.translations!)) {
      it(`${code} has the same paragraphs, headings, lists and tables as the English post`, () => {
        expect(translation.content.map(blockShape)).toEqual(shape);
      });

      if (isDrumSeederPost) {
        it(`${code} keeps the paddy price`, () => {
          const text = translation.content.filter((b) => typeof b === "string").join(" ");
          expect(text).toMatch(/31\s*[–-]\s*32|৩১\s*[–-]\s*৩২|३१\s*[–-]\s*३२/);
        });
      }

      if (!LATIN_SCRIPT.has(code)) {
        it(`${code} has no stray English words`, () => {
          const text = [translation.title, ...translation.content.map((b) =>
            typeof b === "string" ? b : blockText(b),
          )].join(" ");
          expect(text.match(/[A-Za-z]{2,}/g) ?? []).toEqual([]);
        });
      }
    }
  });
}
