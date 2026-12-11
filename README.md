# Sq777 — single-game SEO site

Independent guide and APK download site for **Sq777**, built with Next.js 16 (App Router, TypeScript strict), Tailwind CSS v4 and file-based MDX. Every route is statically generated at build time; `/updates` uses ISR (`revalidate = 3600`).

> **The site is live.** `demoMode` is `false`, so pages are indexable and `robots.txt` allows crawlers. Setting `demoMode` back to `true` makes every page `noindex` and blocks all crawlers in `robots.txt`.

## Setup

Requirements: Node 20.9+ and pnpm 10.

```bash
pnpm install
cp .env.example .env.local   # then edit if needed
pnpm dev                     # http://localhost:3000
pnpm build && pnpm start     # production build
pnpm lint
```

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | No (defaults to `https://sq777.live`) | Canonical origin, **no trailing slash**. Used for canonicals, sitemap, robots, OG URLs and JSON-LD. Set it to the preview URL on staging deployments. |

## Where things live

| Path | What it is |
|---|---|
| `src/lib/site.config.ts` | **Single source of truth**: name, description, developer, genres, demo switch, legal details. Nothing else hardcodes the domain, title or version. |
| `src/lib/versions.ts` | APK version archive (newest first). Drives `/download`, `/download/[version]`, `/updates`, the sitemap and SoftwareApplication JSON-LD. |
| `src/lib/faqs.ts` | FAQ data shared by the visible accordions and FAQPage JSON-LD. |
| `src/content/guides/*.mdx`, `src/content/blog/*.mdx` | Guides and blog posts. |
| `src/lib/seo.ts` | `buildMetadata()`: every page calls it. |
| `src/lib/schema.ts` | JSON-LD builders. Never emits ratings, reviews or download counts. |
| `src/lib/routes.ts` | Route graph (nav, breadcrumbs, related links) and static sitemap entries. |

## Add a guide or blog post

1. Create `src/content/guides/<slug>.mdx` (or `src/content/blog/<slug>.mdx`). The filename **is** the slug.
2. Start it with frontmatter:

   ```yaml
   ---
   title: How to Do Something in Sq777          # max 70 chars
   description: One or two sentences, max 160 characters.
   slug: how-to-do-something                    # kebab-case, must match filename
   publishedAt: "2026-12-01"                    # YYYY-MM-DD
   updatedAt: "2026-12-01"                      # YYYY-MM-DD, not before publishedAt
   keywords:
     - first keyword
     - second keyword
   draft: false                                 # optional; true = hidden everywhere
   ---
   ```

3. Write the body in Markdown. Use `##` and `###` headings (they become the table of contents). Internal links like `[download page](/download)` become client-side links automatically. To flag an unverified fact, wrap it in `<Todo>what to check</Todo>`.
4. Run `pnpm build`. **Invalid frontmatter fails the build** with a list of every problem.

The new post automatically appears in its hub page, the sitemap, related links on sibling posts, and gets its own OG image at `/<collection>/<slug>/opengraph-image`.

## Add a new APK version

1. Open `src/lib/versions.ts` and add an entry **at the top** of the `versions` array:

   ```ts
   {
     version: "1.4.0",
     releasedAt: "2026-12-15",
     fileSize: "54 MB",
     minAndroid: "7.0",
     sha256: "<64-char hex>", // or null if you have not computed it, never a guess
     downloadUrl: "https://<your-file-host>/sq777-1.4.0.apk",
     changes: ["What changed", "Another change"],
   },
   ```

2. That's it. The homepage specs, download page, `/download/v1-4-0`, `/updates`, the sitemap and JSON-LD all update from this entry. Optionally write a blog post about the release.

To compute a checksum on Windows: `certutil -hashfile sq777-1.4.0.apk SHA256`.

**Host APKs externally** (e.g. Cloudflare R2, S3, or the developer’s link), not in `public/`. Large binaries bloat every deployment.

## Going live

Before setting `demoMode: false`:

1. Replace every demo entry in `src/lib/versions.ts` with real releases (remove `demo: true`).
2. In `src/lib/site.config.ts`, replace the `DEMO` values: `contactEmail`, `legal.operatorName`, `legal.country`, `legal.updatedAt`.
3. Rewrite or delete `src/content/blog/sq777-v1-3-0-whats-new.mdx` (demo post).
4. Resolve every placeholder: `grep -rn "<Todo" src` must return only the comment in `src/components/Todo.tsx`.
5. Screenshots live in `public/images/screenshots/` (900×1336 WebP) and are listed in `src/app/page.tsx` (`shots`). Rename a file when you replace it: `/images` is cached as immutable.
6. Set `demoMode: false`, run `pnpm build`, and follow [SEO.md](./SEO.md).

## Technical notes

- **Cache Components is off** (`next.config.ts`), so `/updates` can use route-level `export const revalidate`.
- **No client JS of our own** except the 4 KB mobile-menu closer. MDX is compiled on the server at build time. The rest of the shared bundle is the React and Next.js App Router runtime.
- **Accordions and the mobile menu** use native `<details>`, so content is in the server HTML and works without JavaScript.
- **No analytics, ads, cookies or tracking.** If you add any, update the Privacy Policy first.
- Security headers are set in `next.config.ts`. HSTS deliberately omits `includeSubDomains` and `preload`; add them only once every subdomain serves HTTPS.
