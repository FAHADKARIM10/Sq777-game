import { PostPage, postMetadata, postStaticParams } from "@/components/content/PostPage";

// Unknown and draft slugs are a hard 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return postStaticParams("guides");
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">) {
  return postMetadata("guides", (await params).slug);
}

export default async function Page({ params }: PageProps<"/guides/[slug]">) {
  return <PostPage collection="guides" slug={(await params).slug} />;
}
