import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";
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
  /** Grid columns on large screens (use 3 only in full-width layouts). */
  columns?: 2 | 3;
};

const ICONS: [prefix: string, icon: IconName][] = [
  ["/download", "download"],
  ["/guides", "book"],
  ["/blog", "pen"],
  ["/updates", "refresh"],
  ["/faq", "help"],
  ["/about", "info"],
  ["/contact", "mail"],
  ["/privacy-policy", "lock"],
  ["/terms", "file"],
  ["/dmca", "shield"],
  ["/", "home"],
];

const iconFor = (path: string): IconName =>
  ICONS.find(([p]) => (p === "/" ? path === "/" : path === p || path.startsWith(`${p}/`)))?.[1] ?? "sparkle";

/**
 * Contextual internal links: extras first, then parent, then siblings in
 * the same group, then children. Never links to the current page.
 */
export function RelatedLinks({ path, extra = [], heading = "Related pages", limit = 6, columns = 2 }: Props) {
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
    <section aria-labelledby="related-heading" className="mt-16">
      <p className="eyebrow mb-3">Keep exploring</p>
      <h2 id="related-heading" className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
        {heading}
      </h2>
      <ul className={`mt-6 grid gap-4 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
        {links.map((l) => (
          <li key={l.path} className="reveal">
            <Link href={l.path} className="card card-hover group flex h-full items-start gap-4 p-5">
              <span className="icon-tile" data-size="sm">
                <Icon name={iconFor(l.path)} size={18} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold text-foreground transition-colors group-hover:text-gold-200">{l.label}</span>
                {l.blurb ? <span className="mt-1 block text-sm leading-relaxed text-muted">{l.blurb}</span> : null}
              </span>
              <Icon
                name="arrow-right"
                size={18}
                className="mt-0.5 shrink-0 text-subtle transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold-300"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
