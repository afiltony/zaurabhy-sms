import Image from "next/image";
import Link from "next/link";
import { Languages } from "lucide-react";
import { Noto_Sans_Meetei_Mayek, Noto_Sans_Ol_Chiki } from "next/font/google";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";
import type { BlogPost } from "@/data/blog";
import { BLOG_LANGUAGES, type BlogLanguage, type BlogTranslation } from "@/data/blog-languages";

// Most phones and computers have no font for these two scripts. The files
// download only on a page that uses them, so preloading stays off.
const meetei = Noto_Sans_Meetei_Mayek({ subsets: ["meetei-mayek"], preload: false });
const olChiki = Noto_Sans_Ol_Chiki({ subsets: ["ol-chiki"], preload: false });
const SCRIPT_FONTS = { meetei: meetei.className, olchiki: olChiki.className };

/** The post's text in English, or in `language` when given. */
export function getPostText(post: BlogPost, language?: BlogLanguage) {
  const translation: BlogTranslation | undefined = language
    ? post.translations?.[language.code as keyof typeof post.translations]
    : undefined;
  return {
    title: translation?.title ?? post.title,
    excerpt: translation?.excerpt ?? post.excerpt,
    coverAlt: translation?.coverAlt ?? post.coverAlt ?? post.title,
    videoCaption: translation?.videoCaption ?? post.video?.caption,
    back: translation?.back ?? "← Back to blog",
    content: translation?.content ?? post.content,
  };
}

/** Languages this post can be read in, English first. */
function availableLanguages(post: BlogPost) {
  return [
    { code: "en", name: "English", english: "English", href: `/blog/${post.slug}` },
    ...BLOG_LANGUAGES.filter((language) => post.translations?.[language.code]).map(
      (language) => ({ ...language, href: `/blog/${post.slug}/${language.code}` }),
    ),
  ];
}

export default function BlogArticle({
  post,
  language,
}: {
  post: BlogPost;
  /** Omit for the English original. */
  language?: BlogLanguage;
}) {
  const text = getPostText(post, language);
  const languages = availableLanguages(post);
  const currentCode = language?.code ?? "en";
  const current = languages.find((entry) => entry.code === currentCode);
  const scriptFont = language?.font ? SCRIPT_FONTS[language.font] : "";
  // The brand heading font only covers Latin letters.
  const headingFont = !language || ["de", "it", "fr"].includes(language.code) ? "font-heading" : "";

  return (
    <div className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/blog"
            lang={currentCode}
            dir={language?.dir}
            className={`text-sm font-semibold text-ink-muted transition hover:text-coral ${scriptFont}`}
          >
            {text.back}
          </Link>

          {languages.length > 1 && (
            <details className="relative">
              <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm font-semibold text-ink-soft transition hover:border-coral hover:text-coral">
                <Languages className="h-4 w-4" aria-hidden />
                <span lang={currentCode} className={scriptFont}>
                  {current?.name}
                </span>
                <span className="sr-only">: change language</span>
              </summary>
              <ul className="absolute right-0 z-20 mt-2 max-h-80 w-64 overflow-y-auto rounded-2xl border border-border bg-white p-2 shadow-lg">
                {languages.map((entry) => {
                  const font =
                    "font" in entry && entry.font ? SCRIPT_FONTS[entry.font] : "";
                  const isCurrent = entry.code === currentCode;
                  return (
                    <li key={entry.code}>
                      <Link
                        href={entry.href}
                        hrefLang={entry.code}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`flex items-baseline justify-between gap-3 rounded-xl px-3 py-2 text-sm transition hover:bg-coral/10 ${isCurrent ? "font-bold text-coral" : "text-ink-soft"}`}
                      >
                        <span lang={entry.code} className={font}>
                          {entry.name}
                        </span>
                        <span className="text-xs text-ink-muted">{entry.english}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </details>
          )}
        </div>

        <article lang={currentCode} dir={language?.dir} className={`mt-5 ${scriptFont}`}>
          <div className="overflow-hidden rounded-2xl border border-border bg-white">
            {post.coverImage ? (
              <div className="relative h-72 sm:h-96">
                <Image
                  src={post.coverImage}
                  alt={text.coverAlt}
                  fill
                  sizes="(min-width: 640px) 640px, 100vw"
                  className="object-cover"
                  priority
                />
              </div>
            ) : (
              <PhotoPlaceholder caption={text.title} className="h-72 sm:h-96" />
            )}
          </div>

          <p className="mt-6 text-xs font-semibold text-ink-muted">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString(language ? language.code : "en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
            {post.author && <> &middot; {post.author}</>}
          </p>
          <h1
            className={`mt-1 text-3xl font-bold leading-snug text-ink sm:text-4xl ${headingFont}`}
          >
            {text.title}
          </h1>

          <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
            {text.content.map((block, index) => {
              if (typeof block === "string") return <p key={index}>{block}</p>;
              if ("heading" in block) {
                return (
                  <h2
                    key={index}
                    className={`pt-4 text-xl font-bold text-ink sm:text-2xl ${headingFont}`}
                  >
                    {block.heading}
                  </h2>
                );
              }
              if ("list" in block) {
                const List = block.ordered ? "ol" : "ul";
                return (
                  <List
                    key={index}
                    className={`space-y-2 ps-6 ${block.ordered ? "list-decimal" : "list-disc"}`}
                  >
                    {block.list.map((item, itemIndex) =>
                      typeof item === "string" ? (
                        <li key={itemIndex}>{item}</li>
                      ) : (
                        <li key={itemIndex}>
                          {item.text}
                          <ul className="mt-2 list-[circle] space-y-1 ps-6">
                            {item.items.map((sub) => (
                              <li key={sub}>{sub}</li>
                            ))}
                          </ul>
                        </li>
                      ),
                    )}
                  </List>
                );
              }
              return (
                <div key={index} className="overflow-x-auto rounded-2xl border border-border">
                  <table className="w-full text-left text-sm">
                    {block.header && (
                      <thead className="bg-cream text-ink">
                        <tr>
                          {block.header.map((cell, cellIndex) => (
                            <th key={cellIndex} scope="col" className="px-4 py-3 font-bold">
                              {cell}
                            </th>
                          ))}
                        </tr>
                      </thead>
                    )}
                    <tbody>
                      {block.table.map((row, rowIndex) => (
                        <tr key={rowIndex} className="border-t border-border">
                          {row.map((cell, cellIndex) =>
                            cellIndex === 0 ? (
                              <th key={cellIndex} scope="row" className="px-4 py-3 font-normal">
                                {cell}
                              </th>
                            ) : (
                              <td
                                key={cellIndex}
                                className="whitespace-nowrap px-4 py-3 font-semibold text-ink"
                              >
                                {cell}
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </div>

          {post.video && (
            <figure className="mt-10">
              <video
                src={post.video.src}
                poster={post.video.poster}
                controls
                playsInline
                preload="none"
                className="w-full rounded-2xl border border-border bg-black"
              />
              <figcaption className="mt-2 text-sm text-ink-muted">{text.videoCaption}</figcaption>
            </figure>
          )}
        </article>
      </div>
    </div>
  );
}
