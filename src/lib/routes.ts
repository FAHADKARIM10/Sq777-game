import { isTodo, site } from "@/lib/site.config";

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
 * Static (non-parameterised) routes. Add each route here when its page is
 * created. Dynamic routes (guides, blog, versions) are mapped in sitemap.ts
 * from the same data the pages use.
 */
export const staticRoutes: SitemapEntry[] = [
  { path: "/", lastModified: realDate(site.updatedAt), changeFrequency: "weekly", priority: 1 },
];
