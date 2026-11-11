import { PostList } from "@/components/content/PostList";
import { PageIntro } from "@/components/PageIntro";
import { RelatedLinks } from "@/components/RelatedLinks";
import { COLLECTIONS, getPosts, type Collection } from "@/lib/content";
import { site } from "@/lib/site.config";

export function HubPage({ collection, lead }: { collection: Collection; lead: string }) {
  const meta = COLLECTIONS[collection];
  return (
    <>
      <PageIntro crumbs={[{ name: meta.label, path: meta.basePath }]} title={`${site.name} ${meta.label}`} lead={lead} />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <PostList posts={getPosts(collection)} empty="Nothing published here yet. Check back soon." />
        <div className="max-w-3xl">
          <RelatedLinks path={meta.basePath} />
        </div>
      </div>
    </>
  );
}
