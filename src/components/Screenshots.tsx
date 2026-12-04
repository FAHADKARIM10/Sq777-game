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
      <p className="eyebrow mb-3">Inside the app</p>
      <h2 id="screenshots-heading" className="font-display text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      {/* Focusable so keyboard users can scroll the region. */}
      <ul
        tabIndex={0}
        aria-label={`${title} gallery, scroll horizontally`}
        className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:thin]"
      >
        {images.map((img) => (
          <li key={img.src} className="shrink-0 snap-start">
            <Image
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes="(max-width: 640px) 70vw, 240px"
              className="h-auto w-[70vw] rounded-2xl border border-border shadow-2xl shadow-black/60 transition-[translate,border-color] duration-500 hover:-translate-y-1 hover:border-gold-400/50 sm:w-60"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
