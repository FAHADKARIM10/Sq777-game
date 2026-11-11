import { notFound } from "next/navigation";
import { COLLECTIONS, getPost, getPosts } from "@/lib/content";
import { renderOgImage } from "@/lib/og";
import { site } from "@/lib/site.config";

export const alt = `${site.name} ${COLLECTIONS.guides.singular.toLowerCase()}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getPosts("guides").map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost("guides", (await params).slug);
  if (!post) notFound();
  return renderOgImage({ title: post.title, eyebrow: COLLECTIONS.guides.singular });
}
