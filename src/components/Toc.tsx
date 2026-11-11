export type TocItem = { id: string; text: string; level: 2 | 3 };

/** Heading-derived table of contents with in-page anchor links. */
export function Toc({ items, title = "On this page" }: { items: readonly TocItem[]; title?: string }) {
  if (items.length < 2) return null;
  return (
    <nav aria-labelledby="toc-heading" className="rounded-xl border border-border bg-surface p-5">
      <p id="toc-heading" className="text-sm font-semibold uppercase tracking-wide text-muted">
        {title}
      </p>
      <ol className="mt-3 space-y-2 text-sm">
        {items.map((item) => (
          <li key={item.id} className={item.level === 3 ? "pl-4" : undefined}>
            <a href={`#${item.id}`} className="hover:text-accent hover:underline">
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
