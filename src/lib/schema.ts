/**
 * Typed JSON-LD builders. Every value comes from site.config or content data.
 *
 * HARD RULE: never emit aggregateRating, ratingValue, reviewCount,
 * downloadCount/interactionStatistic or any Review node. We have no real
 * review data; fabricated ratings risk a Google manual action.
 */
import { isTodo, publisher, site } from "@/lib/site.config";
import { absoluteUrl } from "@/lib/seo";

export type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | JsonLdValue[]
  | { [key: string]: JsonLdValue };
export type JsonLdObject = { [key: string]: JsonLdValue };

const FORBIDDEN_KEYS = new Set([
  "aggregateRating",
  "ratingValue",
  "reviewCount",
  "review",
  "reviews",
  "downloadCount",
  "interactionStatistic",
]);

/**
 * Recursively drops undefined/null, empty arrays, unfilled {{TODO}} strings,
 * and any forbidden rating/review key (defence in depth).
 */
function clean<T extends JsonLdValue>(value: T): T | undefined {
  if (value === null || value === undefined) return undefined;
  if (typeof value === "string") return (isTodo(value) ? undefined : value) as T | undefined;
  if (Array.isArray(value)) {
    const arr = value.map((v) => clean(v)).filter((v) => v !== undefined);
    return (arr.length ? arr : undefined) as T | undefined;
  }
  if (typeof value === "object") {
    const out: JsonLdObject = {};
    for (const [k, v] of Object.entries(value)) {
      if (FORBIDDEN_KEYS.has(k)) continue;
      const c = clean(v);
      if (c !== undefined) out[k] = c;
    }
    return out as T;
  }
  return value;
}

function withContext(type: string, body: JsonLdObject): JsonLdObject {
  return clean({ "@context": "https://schema.org", "@type": type, ...body }) ?? {};
}

const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;
const LOGO_URL = absoluteUrl("/icons/icon-512.png");
const OG_URL = absoluteUrl("/opengraph-image");

const developerNode = (): JsonLdObject => ({ "@type": "Organization", name: site.developer });

/** The independent site that publishes this content (not the game developer). */
export function organizationSchema(): JsonLdObject {
  return withContext("Organization", {
    "@id": ORG_ID,
    name: publisher.name,
    url: publisher.url,
    logo: LOGO_URL,
    email: site.contactEmail,
  });
}

export function websiteSchema(): JsonLdObject {
  return withContext("WebSite", {
    "@id": WEBSITE_ID,
    name: site.name,
    url: site.url,
    description: site.description,
    inLanguage: site.language,
    publisher: { "@id": ORG_ID },
  });
}

export function videoGameSchema(): JsonLdObject {
  return withContext("VideoGame", {
    name: site.name,
    url: site.url,
    image: OG_URL,
    description: site.description,
    genre: [...site.genre],
    gamePlatform: [...site.platforms],
    operatingSystem: site.operatingSystem,
    applicationCategory: "GameApplication",
    author: developerNode(),
    inLanguage: site.language,
    // schema.org format: "18-" means 18 and older.
    typicalAgeRange: `${site.minAge}-`,
  });
}

type AppVersionInput = {
  version: string;
  releasedAt: string;
  fileSize: string;
  minAndroid: string;
  downloadUrl: string;
};

/**
 * Download builds: the APK as an installable application. Defaults to the
 * latest version from site.config; pass a version (and its page path) for
 * /download/[version].
 */
export function softwareApplicationSchema(v?: AppVersionInput, path = "/download"): JsonLdObject {
  const minAndroid = v?.minAndroid ?? site.minAndroid;
  return withContext("SoftwareApplication", {
    name: `${site.name} APK`,
    url: absoluteUrl(path),
    image: OG_URL,
    description: site.description,
    applicationCategory: "GameApplication",
    operatingSystem: isTodo(minAndroid) ? site.operatingSystem : `${site.operatingSystem} ${minAndroid}+`,
    softwareVersion: v?.version ?? site.currentVersion,
    fileSize: v?.fileSize ?? site.fileSize ?? undefined,
    datePublished: v?.releasedAt,
    dateModified: v?.releasedAt ?? site.updatedAt,
    downloadUrl: v?.downloadUrl,
    author: developerNode(),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: site.priceCurrency,
    },
  });
}

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbSchema(items: readonly BreadcrumbItem[]): JsonLdObject {
  return withContext("BreadcrumbList", {
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  });
}

export type QA = { question: string; answer: string };

export function faqSchema(qas: readonly QA[]): JsonLdObject {
  return withContext("FAQPage", {
    mainEntity: qas.map((qa) => ({
      "@type": "Question",
      name: qa.question,
      acceptedAnswer: { "@type": "Answer", text: qa.answer },
    })),
  });
}

export type ArticleInput = {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt?: string;
  image?: string;
  keywords?: readonly string[];
};

export function articleSchema(post: ArticleInput): JsonLdObject {
  const url = absoluteUrl(post.path);
  return withContext("Article", {
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    image: post.image ? absoluteUrl(post.image) : OG_URL,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    keywords: post.keywords ? post.keywords.join(", ") : undefined,
    inLanguage: site.language,
    author: { "@type": "Organization", name: publisher.name, url: publisher.url },
    publisher: { "@id": ORG_ID },
  });
}
