import type { MetadataRoute } from "next";
import { site } from "@/lib/site.config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: site.demoMode
      ? // Demo data must not be crawled. Flip site.demoMode to go live.
        [{ userAgent: "*", disallow: "/" }]
      : [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
