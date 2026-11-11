import Image from "next/image";

export type Screenshot = { src: string; alt: string; width: number; height: number };

/**
 * Horizontally scrolling screenshot strip. Lazy-loaded (never `priority`);
 * explicit width/height reserve space, so CLS stays 0.
 * Renders nothing until real screenshots exist.
 */
export function Screenshots({ images, title = "Screenshots" }: { images: readonly Screenshot[]; title?: string }) {
  if (images.length === 0) return null;
  return (
    <section aria-labelledby="screenshots-heading">
      <h2 id="screenshots-heading" className="text-2xl font-bold">
        {title}
      </h2>
      {/* Focusable so keyboard users can scroll the region. */}
      <ul
        tabIndex={0}
        aria-label={`${title} gallery, scroll horizontally`}
        className="mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3"
      >
        {images.map((img) => (
          <li key={img.src} className="shrink-0 snap-start">
            <Image
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes="(max-width: 640px) 70vw, 240px"
              className="h-auto w-[70vw] rounded-xl border border-border sm:w-60"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
