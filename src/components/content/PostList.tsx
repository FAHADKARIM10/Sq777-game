import Link from "next/link";
import type { Post } from "@/lib/content";
import { formatDate } from "@/lib/versions";

/** Card grid for a collection hub. */
export function PostList({ posts, empty }: { posts: readonly Post[]; empty: string }) {
  if (posts.length === 0) return <p className="text-muted">{empty}</p>;
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {posts.map((p) => (
        <li key={p.slug}>
          <article className="relative flex h-full flex-col rounded-xl border border-border bg-surface p-5 hover:border-accent">
            <h2 className="text-lg font-bold leading-snug">
              <Link href={p.path} className="after:absolute after:inset-0 hover:text-accent">
                {p.title}
              </Link>
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
            <p className="mt-4 text-xs text-muted">
              <time dateTime={p.updatedAt}>Updated {formatDate(p.updatedAt)}</time> · {p.readingMinutes} min read
            </p>
          </article>
        </li>
      ))}
    </ul>
  );
}
