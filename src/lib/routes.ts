import { isTodo, site } from "@/lib/site.config";

/* ------------------------------------------------------------------ */
/* Route graph: drives Header, Footer, Breadcrumbs and RelatedLinks.  */
/* ------------------------------------------------------------------ */

export type RouteGroup = "main" | "legal";

export type RouteNode = {
  path: string;
  /** Short label for nav and breadcrumbs. */
  label: string;
  /** One-line blurb used by RelatedLinks. */
  blurb: string;
  parent: string | null;
  group: RouteGroup;
};

export const routeGraph: readonly RouteNode[] = [
  { path: "/", label: "Home", blurb: `What ${site.name} is, features and quick start`, parent: null, group: "main" },
  { path: "/download", label: "Download", blurb: `Get the latest ${site.name} APK and install it step by step`, parent: "/", group: "main" },
  { path: "/guides", label: "Guides", blurb: "How-to guides for installing, playing and fixing problems", parent: "/", group: "main" },
  { path: "/updates", label: "Updates", blurb: "Changelog and version history, newest first", parent: "/", group: "main" },
  { path: "/faq", label: "FAQ", blurb: `Answers to common ${site.name} questions`, parent: "/", group: "main" },
  { path: "/blog", label: "Blog", blurb: "News, explainers and tips", parent: "/", group: "main" },
  { path: "/about", label: "About", blurb: "Who runs this independent site and why", parent: "/", group: "legal" },
  { path: "/contact", label: "Contact", blurb: "Get in touch with the site team", parent: "/", group: "legal" },
  { path: "/privacy-policy", label: "Privacy Policy", blurb: "What data this site collects and how it is used", parent: "/", group: "legal" },
  { path: "/terms", label: "Terms of Use", blurb: "Rules for using this website", parent: "/", group: "legal" },
  { path: "/dmca", label: "DMCA", blurb: "Copyright notices and takedown requests", parent: "/", group: "legal" },
];

const byPath = new Map(routeGraph.map((r) => [r.path, r]));

export function getRoute(path: string): RouteNode | undefined {
  return byPath.get(path);
}

/** Primary navigation (header). */
export const mainNav = routeGraph.filter((r) => r.group === "main" && r.path !== "/");

/** Footer legal links. */
export const legalNav = routeGraph.filter((r) => r.group === "legal");

/** Parent path of any route, including dynamic ones like /guides/foo. */
export function parentPathOf(path: string): string | null {
  const node = byPath.get(path);
  if (node) return node.parent;
  if (path === "/") return null;
  const idx = path.lastIndexOf("/");
  return idx <= 0 ? "/" : path.slice(0, idx);
}

/* ------------------------------------------------------------------ */
/* Sitemap registry                                                   */
/* ------------------------------------------------------------------ */

export type SitemapEntry = {
  path: string;
  /** ISO date of the last real content change; omitted when unknown. */
  lastModified?: string;
  changeFrequency?: "daily" | "weekly" | "monthly" | "yearly";
  priority?: number;
};

/** Returns the date only if it is a real, parseable date (never a TODO). */
export function realDate(value: string | null | undefined): string | undefined {
  if (!value || isTodo(value)) return undefined;
  return Number.isNaN(Date.parse(value)) ? undefined : value;
}

/**
 * Static (non-parameterised) routes that currently exist. Add each route
 * here when its page is created. Dynamic routes (guides, blog, versions)
 * are mapped in sitemap.ts from the same data the pages use.
 */
const contentDate = realDate(site.updatedAt);
const legalDate = realDate(site.legal.updatedAt);

export const staticRoutes: SitemapEntry[] = [
  { path: "/", lastModified: contentDate, changeFrequency: "weekly", priority: 1 },
  { path: "/download", lastModified: contentDate, changeFrequency: "weekly", priority: 0.9 },
  { path: "/updates", lastModified: contentDate, changeFrequency: "weekly", priority: 0.7 },
  { path: "/faq", lastModified: contentDate, changeFrequency: "monthly", priority: 0.7 },
  { path: "/about", lastModified: legalDate, changeFrequency: "yearly", priority: 0.3 },
  { path: "/contact", lastModified: legalDate, changeFrequency: "yearly", priority: 0.3 },
  { path: "/privacy-policy", lastModified: legalDate, changeFrequency: "yearly", priority: 0.2 },
  { path: "/terms", lastModified: legalDate, changeFrequency: "yearly", priority: 0.2 },
  { path: "/dmca", lastModified: legalDate, changeFrequency: "yearly", priority: 0.2 },
];
