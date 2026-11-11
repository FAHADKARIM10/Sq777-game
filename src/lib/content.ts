/**
 * File-based MDX content: src/content/{guides,blog}/<slug>.mdx
 *
 * Frontmatter is strictly validated; any invalid file FAILS THE BUILD.
 * `draft: true` posts are excluded from listings, the sitemap and
 * generateStaticParams (so their URLs 404).
 */
import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import type { TocItem } from "@/components/Toc";
import { MAX_DESCRIPTION } from "@/lib/seo";

export const COLLECTIONS = {
  guides: { label: "Guides", singular: "Guide", basePath: "/guides" },
  blog: { label: "Blog", singular: "Blog post", basePath: "/blog" },
} as const;

export type Collection = keyof typeof COLLECTIONS;

export type Frontmatter = {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  updatedAt: string;
  keywords: string[];
  draft: boolean;
};

export type Post = Frontmatter & {
  collection: Collection;
  /** Route path, e.g. /guides/how-to-install */
  path: string;
  /** Raw MDX body (frontmatter stripped). */
  body: string;
  /** h2/h3 headings for the TOC, ids match the rendered headings. */
  headings: TocItem[];
  readingMinutes: number;
};

const CONTENT_DIR = path.join(process.cwd(), "src", "content");
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ALLOWED_KEYS = new Set(["title", "description", "slug", "publishedAt", "updatedAt", "keywords", "draft"]);

/* ------------------------------ validation ------------------------------ */

class FrontmatterError extends Error {
  constructor(file: string, problems: string[]) {
    super(`[content] Invalid frontmatter in ${file}:\n  - ${problems.join("\n  - ")}`);
  }
}

/** YAML parses unquoted dates as Date objects; normalise both forms. */
function toIsoDate(value: unknown): string | null {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && DATE_RE.test(value) && !Number.isNaN(Date.parse(value))) return value;
  return null;
}

function validate(data: Record<string, unknown>, file: string, expectedSlug: string): Frontmatter {
  const problems: string[] = [];
  const str = (key: string, max?: number): string => {
    const v = data[key];
    if (typeof v !== "string" || v.trim() === "") {
      problems.push(`"${key}" must be a non-empty string`);
      return "";
    }
    if (max && v.length > max) problems.push(`"${key}" is ${v.length} chars (max ${max})`);
    return v.trim();
  };

  for (const key of Object.keys(data)) if (!ALLOWED_KEYS.has(key)) problems.push(`unknown key "${key}"`);

  const title = str("title", 70);
  const description = str("description", MAX_DESCRIPTION);
  const slug = str("slug");
  if (slug && !SLUG_RE.test(slug)) problems.push(`"slug" must be kebab-case (got "${slug}")`);
  if (slug && slug !== expectedSlug) problems.push(`"slug" "${slug}" must match the filename "${expectedSlug}"`);

  const publishedAt = toIsoDate(data.publishedAt);
  if (!publishedAt) problems.push(`"publishedAt" must be a YYYY-MM-DD date`);
  const updatedAt = toIsoDate(data.updatedAt);
  if (!updatedAt) problems.push(`"updatedAt" must be a YYYY-MM-DD date`);
  if (publishedAt && updatedAt && updatedAt < publishedAt) problems.push(`"updatedAt" is earlier than "publishedAt"`);

  const kw = data.keywords;
  if (!Array.isArray(kw) || kw.length === 0 || !kw.every((k) => typeof k === "string" && k.trim() !== "")) {
    problems.push(`"keywords" must be a non-empty list of strings`);
  }

  const draft = data.draft ?? false;
  if (typeof draft !== "boolean") problems.push(`"draft" must be true or false`);

  if (problems.length) throw new FrontmatterError(file, problems);

  return {
    title,
    description,
    slug,
    publishedAt: publishedAt!,
    updatedAt: updatedAt!,
    keywords: (kw as string[]).map((k) => k.trim()),
    draft: draft as boolean,
  };
}

/* ------------------------------- headings ------------------------------- */

/** Shared by TOC extraction and the rendered h2/h3 ids, so they always match. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&[a-z]+;/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/[\s-]+/g, "-");
}

/** Strip inline markdown so "## Using **bold** [x](y)" -> "Using bold x". */
export function plainHeading(md: string): string {
  return md
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .trim();
}

function extractHeadings(body: string): TocItem[] {
  const items: TocItem[] = [];
  let inFence = false;
  for (const line of body.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const text = plainHeading(m[2]);
    items.push({ id: slugify(text), text, level: m[1].length as 2 | 3 });
  }
  return items;
}

/* -------------------------------- loading -------------------------------- */

const loadCollection = cache((collection: Collection): Post[] => {
  const dir = path.join(CONTENT_DIR, collection);
  if (!fs.existsSync(dir)) return [];

  const posts = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((file): Post => {
      const full = path.join(dir, file);
      const { data, content } = matter(fs.readFileSync(full, "utf8"));
      const fm = validate(data, `src/content/${collection}/${file}`, file.replace(/\.mdx$/, ""));
      const words = content.split(/\s+/).filter(Boolean).length;
      return {
        ...fm,
        collection,
        path: `${COLLECTIONS[collection].basePath}/${fm.slug}`,
        body: content,
        headings: extractHeadings(content),
        readingMinutes: Math.max(1, Math.round(words / 220)),
      };
    });

  const seen = new Set<string>();
  for (const p of posts) {
    if (seen.has(p.slug)) throw new Error(`[content] Duplicate slug "${p.slug}" in ${collection}`);
    seen.add(p.slug);
  }

  // Newest first.
  return posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.title.localeCompare(b.title));
});

/** Published (non-draft) posts, newest first. */
export function getPosts(collection: Collection): Post[] {
  return loadCollection(collection).filter((p) => !p.draft);
}

/** A published post, or undefined (drafts are treated as missing). */
export function getPost(collection: Collection, slug: string): Post | undefined {
  return getPosts(collection).find((p) => p.slug === slug);
}

/** Latest updatedAt across a collection, for hub-page lastModified. */
export function latestUpdate(collection: Collection): string | undefined {
  return getPosts(collection)
    .map((p) => p.updatedAt)
    .sort()
    .at(-1);
}
