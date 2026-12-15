import { describe, expect, it } from "vitest";
import { BLOG_POSTS } from "@/data/blog";
import { BLOG_LANGUAGES } from "@/data/blog-languages";

const LATIN_SCRIPT = new Set(["de", "it", "fr"]);

for (const post of BLOG_POSTS) {
  if (!post.translations) continue;
  const shape = post.content.map((block) => (typeof block === "string" ? "p" : "h"));

  describe(`translations of ${post.slug}`, () => {
    it("covers every blog language", () => {
      expect(Object.keys(post.translations!).sort()).toEqual(
        BLOG_LANGUAGES.map((language) => language.code).sort(),
      );
    });

    for (const [code, translation] of Object.entries(post.translations!)) {
      it(`${code} has the same paragraphs and headings as the English post`, () => {
        const translated = translation.content.map((block) =>
          typeof block === "string" ? "p" : "h",
        );
        expect(translated).toEqual(shape);
      });

      it(`${code} keeps the paddy price`, () => {
        const text = translation.content.filter((b) => typeof b === "string").join(" ");
        expect(text).toMatch(/31\s*[–-]\s*32|৩১\s*[–-]\s*৩২|३१\s*[–-]\s*३२/);
      });

      if (!LATIN_SCRIPT.has(code)) {
        it(`${code} has no stray English words`, () => {
          const text = [translation.title, ...translation.content.map((b) =>
            typeof b === "string" ? b : b.heading,
          )].join(" ");
          expect(text.match(/[A-Za-z]{2,}/g) ?? []).toEqual([]);
        });
      }
    }
  });
}
