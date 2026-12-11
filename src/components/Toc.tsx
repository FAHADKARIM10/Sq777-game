import { ScrollSpy } from "@/components/ScrollSpy";
import { Icon } from "@/components/ui/Icon";

export type TocItem = { id: string; text: string; level: 2 | 3 };

function TocList({ items }: { items: readonly TocItem[] }) {
  return (
    <ol className="border-l border-white/10 text-sm">
      {items.map((item) => (
        <li key={item.id} className={item.level === 3 ? "pl-3" : undefined}>
          <a href={`#${item.id}`} className="toc-link leading-snug">
            {item.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

/**
 * Heading-derived table of contents with in-page anchor links.
 * Mobile: collapsed disclosure above the content. Desktop: sticky card
 * with the current section highlighted.
 */
export function Toc({ items, title = "On this page" }: { items: readonly TocItem[]; title?: string }) {
  if (items.length < 2) return null;
  return (
    <>
      <details className="card group lg:hidden">
        <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
          <span className="icon-tile" data-size="sm">
            <Icon name="layers" size={18} />
          </span>
          <span className="flex-1 whitespace-nowrap font-semibold">{title}</span>
          <span className="chip hidden min-[380px]:inline-flex">{items.length} sections</span>
          <Icon name="chevron-down" size={18} className="text-gold-300 transition-transform duration-300 group-open:rotate-180" />
        </summary>
        <nav aria-label={title} className="px-5 pb-5">
          <TocList items={items} />
        </nav>
      </details>

      <nav
        id="toc-desktop"
        aria-labelledby="toc-heading"
        className="card hidden max-h-[calc(100dvh-8rem)] overflow-y-auto p-5 [scrollbar-width:thin] lg:block"
      >
        <p id="toc-heading" className="eyebrow mb-4">
          {title}
        </p>
        <TocList items={items} />
        <ScrollSpy navId="toc-desktop" />
      </nav>
    </>
  );
}
