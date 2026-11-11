import Link from "next/link";
import { getRoute, parentPathOf, routeGraph, type RouteNode } from "@/lib/routes";

export type ExtraLink = { path: string; label: string; blurb?: string };

type Props = {
  /** Current page path. */
  path: string;
  /** Contextual links to put first (e.g. sibling guides). */
  extra?: readonly ExtraLink[];
  heading?: string;
  /** Max links shown. */
  limit?: number;
};

/**
 * Contextual internal links: extras first, then parent, then siblings in
 * the same group, then children. Never links to the current page.
 */
export function RelatedLinks({ path, extra = [], heading = "Related pages", limit = 6 }: Props) {
  const current = getRoute(path);
  const parentPath = parentPathOf(path);
  const group = current?.group ?? "main";

  const graphLinks: RouteNode[] = [];
  const parent = parentPath ? getRoute(parentPath) : undefined;
  if (parent) graphLinks.push(parent);
  graphLinks.push(
    ...routeGraph.filter((r) => r.parent === parentPath && r.group === group),
    ...routeGraph.filter((r) => r.parent === path),
  );

  const seen = new Set<string>([path]);
  const links: ExtraLink[] = [];
  for (const l of [...extra, ...graphLinks.map((r) => ({ path: r.path, label: r.label, blurb: r.blurb }))]) {
    if (seen.has(l.path)) continue;
    seen.add(l.path);
    links.push(l);
    if (links.length >= limit) break;
  }
  if (links.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="mt-12">
      <h2 id="related-heading" className="text-xl font-bold">
        {heading}
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.path}>
            <Link
              href={l.path}
              className="block h-full rounded-xl border border-border bg-surface p-4 hover:border-accent"
            >
              <span className="font-semibold text-foreground">{l.label}</span>
              {l.blurb ? <span className="mt-1 block text-sm text-muted">{l.blurb}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
