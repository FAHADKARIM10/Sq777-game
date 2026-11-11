# SEO post-deploy checklist

Run through this after every production deploy that changes routes, metadata or structured data, and in full for the first launch.

## 0. Before the first launch

- [ ] All demo data replaced (see "Going live" in [README.md](./README.md)).
- [ ] `grep -rn "<Todo" src` returns nothing except `src/components/Todo.tsx`.
- [ ] `demoMode: false` in `src/lib/site.config.ts`.
- [ ] `NEXT_PUBLIC_SITE_URL` set to the production origin (`https://sq777.live`, no trailing slash) in the hosting provider’s environment variables.
- [ ] `www.` and `http://` variants redirect (301) to the canonical `https://sq777.live`. Configure this at the host/DNS level.

## 1. Crawl files respond

- [ ] `https://sq777.live/robots.txt` returns 200 and shows `Allow: /`, `Disallow: /api/` and `Sitemap: https://sq777.live/sitemap.xml`.
  - If it shows `Disallow: /`, demo mode is still on.
- [ ] `https://sq777.live/sitemap.xml` returns 200 and lists every guide, blog post and version page with absolute `https://` URLs, no trailing slashes, and no drafts.

## 2. One canonical per page

Spot-check `/`, `/download`, one `/download/v…` page, one guide and one legal page:

- [ ] View source shows exactly **one** `<link rel="canonical">`, pointing at the page’s own URL.
- [ ] `<meta name="robots">` reads `index, follow` (not `noindex`).
- [ ] There is exactly one `<h1>`.

PowerShell quick check:

```powershell
$u = "https://sq777.live/download"
(curl.exe -s $u | Select-String -Pattern 'rel="canonical"' -AllMatches).Matches.Count   # expect 1
```

## 3. Rich Results Test

Run [Google’s Rich Results Test](https://search.google.com/test/rich-results) on:

- [ ] `https://sq777.live/` — expect **FAQPage**, plus Organization and BreadcrumbList detected. VideoGame and SoftwareApplication are valid schema but may show as “not eligible” for rich results because we intentionally publish no ratings or reviews. That is expected and correct; do **not** add fake ratings.
- [ ] One guide, e.g. `/guides/how-to-install-sq777-apk` — expect **Article** and **BreadcrumbList** with no errors.
- [ ] `/faq` — expect **FAQPage**. (Google currently shows FAQ rich results mainly for authoritative government and health sites, so the markup may validate without producing a visible rich result.)

Also paste the homepage into the [Schema Markup Validator](https://validator.schema.org/) to confirm there are no errors.

## 4. Social previews

- [ ] Check `/`, `/download` and one guide in a link-preview debugger (e.g. the Facebook Sharing Debugger or opengraph.xyz). Expect a 1200×630 image, title and description.

## 5. Search Console

- [ ] Verify the domain property for `sq777.live` (DNS TXT record verifies all protocols and subdomains).
- [ ] **Sitemaps → Add** `https://sq777.live/sitemap.xml`.
- [ ] **URL Inspection** on `/` and `/download` → *Request indexing*.
- [ ] After a few days, check **Pages** (indexing report) for “Duplicate without user-selected canonical”, “Alternate page with proper canonical” or soft-404 warnings.
- [ ] After each new version or post: the sitemap updates automatically; re-request indexing for the new URL.

## 6. Core Web Vitals: field data is what ranks

Lighthouse is a **lab** test on one machine. Rankings use **field** data from real Chrome users (CrUX), aggregated over 28 days.

- [ ] After launch traffic builds up, check **Search Console → Core Web Vitals** (mobile and desktop).
- [ ] Check [PageSpeed Insights](https://pagespeed.web.dev/) for the origin. The “Discover what your real users are experiencing” section is CrUX field data; it appears only once there is enough traffic.
- Targets (75th percentile): **LCP < 2.5 s**, **INP < 200 ms**, **CLS < 0.1**.
- Lab baseline at the end of Phase 6 (local machine, Lighthouse 12.8.2): desktop 100/100/100/100; mobile 93–98 performance (run-to-run variance) and 100 for accessibility, best practices and SEO; CLS 0 on every page tested.

## 7. Ongoing

- Keep `updatedAt` in MDX frontmatter honest: change it only when the content materially changes. The sitemap’s `lastmod` comes from it.
- Never add `aggregateRating`, `review` or download counts to structured data without genuine, verifiable data. Fabricated ratings risk a manual action.
- When adding analytics or ads later, update the Privacy Policy first, and re-run Lighthouse; third-party scripts are the most common cause of CWV regressions.
