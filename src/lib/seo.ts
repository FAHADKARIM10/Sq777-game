import type { Metadata } from "next";
import { site } from "@/lib/site.config";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const MAX_DESCRIPTION = 160;

type BuildMetadataInput = {
  /** Page title. Templated as "%s | <name>" unless `absoluteTitle` is true. */
  title: string;
  description: string;
  /** Route path beginning with "/", no trailing slash (except "/"). */
  path: string;
  /** Absolute or root-relative OG image URL. Defaults to the root OG image. */
  ogImage?: string;
  type?: "website" | "article";
  noIndex?: boolean;
  absoluteTitle?: boolean;
  /** Article-only extras. */
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: readonly string[];
};

/** Normalise a route path to the site's trailingSlash:false convention. */
export function normalizePath(path: string): string {
  if (!path.startsWith("/")) throw new Error(`[seo] path must start with "/": ${path}`);
  return path === "/" ? "/" : path.replace(/\/+$/, "");
}

/** Absolute URL for a route path, e.g. absoluteUrl("/faq") -> https://…/faq */
export function absoluteUrl(path: string): string {
  const p = normalizePath(path);
  return p === "/" ? site.url : `${site.url}${p}`;
}

export function buildMetadata({
  title,
  description,
  path,
  ogImage,
  type = "website",
  noIndex = false,
  absoluteTitle = false,
  publishedTime,
  modifiedTime,
  keywords,
}: BuildMetadataInput): Metadata {
  if (description.length > MAX_DESCRIPTION) {
    // Fail the build rather than ship a truncated snippet.
    throw new Error(
      `[seo] description for "${path}" is ${description.length} chars (max ${MAX_DESCRIPTION}).`,
    );
  }

  const url = absoluteUrl(path);
  const image = {
    url: ogImage ?? "/opengraph-image",
    width: OG_SIZE.width,
    height: OG_SIZE.height,
    alt: title,
  };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords: [...keywords] } : {}),
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      siteName: site.name,
      locale: site.locale,
      title,
      description,
      images: [image],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage ?? "/twitter-image"],
      ...(site.twitter ? { site: site.twitter, creator: site.twitter } : {}),
    },
    // Demo mode: never let placeholder data get indexed.
    robots: noIndex || site.demoMode
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}
