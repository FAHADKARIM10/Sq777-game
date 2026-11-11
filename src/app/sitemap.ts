import type { MetadataRoute } from "next";
import { COLLECTIONS, getPosts, latestUpdate, type Collection } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";
import { staticRoutes, type SitemapEntry } from "@/lib/routes";
import { versionSlug, versions } from "@/lib/versions";

function toEntry(e: SitemapEntry): MetadataRoute.Sitemap[number] {
  return {
    url: absoluteUrl(e.path),
    // Real content dates only; never `new Date()` at build time.
    ...(e.lastModified ? { lastModified: e.lastModified } : {}),
    ...(e.changeFrequency ? { changeFrequency: e.changeFrequency } : {}),
    ...(e.priority !== undefined ? { priority: e.priority } : {}),
  };
}

function collectionEntries(collection: Collection): SitemapEntry[] {
  // getPosts() already excludes drafts.
  const posts = getPosts(collection);
  return [
    { path: COLLECTIONS[collection].basePath, lastModified: latestUpdate(collection), changeFrequency: "weekly", priority: 0.8 },
    ...posts.map((p) => ({ path: p.path, lastModified: p.updatedAt, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const versionEntries: SitemapEntry[] = versions.map((v) => ({
    path: `/download/${versionSlug(v.version)}`,
    lastModified: v.releasedAt,
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...collectionEntries("guides"), ...collectionEntries("blog"), ...versionEntries].map(toEntry);
}
