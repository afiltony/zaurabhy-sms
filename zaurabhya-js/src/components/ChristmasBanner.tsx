import Image from "next/image";
import Link from "next/link";
import { CHRISTMAS_PHOTOS } from "@/data/christmas";

export default function ChristmasBanner() {
  const photo = CHRISTMAS_PHOTOS.stew;

  return (
    <section className="px-4 pt-11 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-border bg-white md:grid-cols-2">
        <div className="relative h-56 md:h-auto md:min-h-72">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="p-6 sm:p-9">
          <p className="mb-2.5 text-xs font-bold tracking-[0.2em] text-coral">
            CHRISTMAS 2026
          </p>
          <h2 className="font-heading text-3xl font-bold text-ink">
            Christmas morning appam
          </h2>
          <p className="mt-3 text-base text-ink-muted">
            Kuttanadu rice for appam and stew, smoked kudam puli for the
            Christmas meen curry. Both on Amazon.
          </p>
          <Link
            href="/christmas"
            className="mt-5 inline-block rounded-full bg-coral px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal"
          >
            Recipes &amp; Amazon links
          </Link>
          <p className="mt-5 text-[11px] text-ink-muted">
            Photo:{" "}
            <a href={photo.source} className="underline">
              {photo.author}
            </a>
            ,{" "}
            <a href={photo.licenseUrl} className="underline">
              {photo.license}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
