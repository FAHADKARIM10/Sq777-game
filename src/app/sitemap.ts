import type { MetadataRoute } from "next";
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

export default function sitemap(): MetadataRoute.Sitemap {
  const versionEntries: SitemapEntry[] = versions.map((v) => ({
    path: `/download/${versionSlug(v.version)}`,
    lastModified: v.releasedAt,
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...versionEntries].map(toEntry);
}
