import { PostPage, postMetadata, postStaticParams } from "@/components/content/PostPage";

// Unknown and draft slugs are a hard 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return postStaticParams("blog");
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  return postMetadata("blog", (await params).slug);
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  return <PostPage collection="blog" slug={(await params).slug} />;
}
