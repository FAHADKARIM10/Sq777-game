import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { COLLECTIONS, type Post } from "@/lib/content";
import { formatDate } from "@/lib/versions";

/** Card grid for a collection hub. Whole card is clickable via the title link's overlay. */
export function PostList({ posts, empty }: { posts: readonly Post[]; empty: string }) {
  if (posts.length === 0) return <p className="card p-6 text-muted">{empty}</p>;
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {posts.map((p) => (
        <li key={p.slug} className="reveal">
          <article className="card card-hover group relative flex h-full flex-col overflow-hidden p-6">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold-400/0 to-transparent transition-colors duration-500 group-hover:via-gold-400/70"
            />
            <div className="flex items-center gap-2 text-xs">
              <span className="chip chip-gold">{COLLECTIONS[p.collection].singular}</span>
              <span className="inline-flex items-center gap-1.5 text-subtle">
                <Icon name="clock" size={14} />
                {p.readingMinutes} min read
              </span>
            </div>
            <h2 className="mt-4 font-display text-lg font-semibold leading-snug tracking-tight">
              <Link href={p.path} className="transition-colors after:absolute after:inset-0 group-hover:text-gold-200">
                {p.title}
              </Link>
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
            <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4 text-xs text-subtle">
              <time dateTime={p.updatedAt}>Updated {formatDate(p.updatedAt)}</time>
              <span aria-hidden="true" className="inline-flex items-center gap-1.5 font-bold text-gold-300">
                Read
                <Icon name="arrow-right" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
