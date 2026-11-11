import { notFound } from "next/navigation";
import { Mdx } from "@/components/content/Mdx";
import { DownloadButton } from "@/components/DownloadButton";
import { PageIntro } from "@/components/PageIntro";
import { RelatedLinks } from "@/components/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { Toc } from "@/components/Toc";
import { COLLECTIONS, getPost, getPosts, type Collection } from "@/lib/content";
import { articleSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site.config";
import { formatDate } from "@/lib/versions";

/** Path of the per-post OG image route (opengraph-image.tsx in [slug]). */
export const postOgImage = (collection: Collection, slug: string) =>
  `${COLLECTIONS[collection].basePath}/${slug}/opengraph-image`;

export function postStaticParams(collection: Collection) {
  return getPosts(collection).map((p) => ({ slug: p.slug }));
}

export function postMetadata(collection: Collection, slug: string) {
  const post = getPost(collection, slug);
  if (!post) notFound();
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: post.path,
    type: "article",
    ogImage: postOgImage(collection, slug),
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    keywords: post.keywords,
  });
}

export function PostPage({ collection, slug }: { collection: Collection; slug: string }) {
  const post = getPost(collection, slug);
  if (!post) notFound();
  const meta = COLLECTIONS[collection];

  // Up to 4 sibling posts in the same collection for internal linking.
  const siblings = getPosts(collection)
    .filter((p) => p.slug !== slug)
    .slice(0, 4)
    .map((p) => ({ path: p.path, label: p.title, blurb: p.description }));

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: post.title,
          description: post.description,
          path: post.path,
          publishedAt: post.publishedAt,
          updatedAt: post.updatedAt,
          image: postOgImage(collection, slug),
          keywords: post.keywords,
        })}
      />
      <PageIntro
        crumbs={[
          { name: meta.label, path: meta.basePath },
          { name: post.title, path: post.path },
        ]}
        title={post.title}
        lead={post.description}
      >
        <p className="mt-4 text-sm text-muted">
          <time dateTime={post.publishedAt}>Published {formatDate(post.publishedAt)}</time>
          {post.updatedAt !== post.publishedAt ? (
            <>
              {" · "}
              <time dateTime={post.updatedAt}>Updated {formatDate(post.updatedAt)}</time>
            </>
          ) : null}
          {` · ${post.readingMinutes} min read`}
        </p>
      </PageIntro>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1fr_260px]">
        {/* Single TOC: above the article on mobile, sticky sidebar on desktop. */}
        <aside className="lg:order-last">
          <div className="lg:sticky lg:top-24">
            <Toc items={post.headings} />
          </div>
        </aside>
        <div className="min-w-0 max-w-3xl">
          <article className="prose-content">
            <Mdx source={post.body} />
          </article>
          <div className="mt-12 rounded-xl border border-border bg-surface p-6">
            <p className="font-semibold">Ready to install {site.name}?</p>
            <p className="mt-1 text-sm text-muted">Get the latest APK and follow the step-by-step guide.</p>
            <DownloadButton className="mt-4" />
          </div>
          <RelatedLinks
            path={post.path}
            heading={`More ${meta.label.toLowerCase()}`}
            extra={[...siblings, { path: "/download", label: `Download ${site.name}`, blurb: "Latest APK and install steps" }]}
          />
        </div>
      </div>
    </>
  );
}
