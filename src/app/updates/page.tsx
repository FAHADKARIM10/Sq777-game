import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { RelatedLinks } from "@/components/RelatedLinks";
import { Icon } from "@/components/ui/Icon";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site.config";
import { formatDate, isLatest, versionSlug, versions } from "@/lib/versions";

// ISR: the only non-static route. Re-generated at most once an hour.
export const revalidate = 3600;

const PATH = "/updates";

export const metadata = buildMetadata({
  title: `${site.name} Updates & Changelog`,
  description: `Every ${site.name} APK release, newest first: what changed in each version, release dates and file sizes, with links to download any version.`,
  path: PATH,
});

export default function UpdatesPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ name: "Updates", path: PATH }]}
        title={`${site.name} Updates & Changelog`}
        lead="All releases, newest first. Tap a version to see its file details and download it."
      />
      <div className="shell py-14">
        <div className="max-w-3xl">
          {versions.length === 0 ? (
            <p className="card p-6 text-muted">No releases have been published yet.</p>
          ) : (
            <ol className="relative space-y-8 pl-10 before:absolute before:bottom-4 before:left-[0.6875rem] before:top-4 before:w-px before:bg-linear-to-b before:from-gold-400/60 before:via-border-strong before:to-transparent">
              {versions.map((v) => {
                const latest = isLatest(v);
                return (
                  <li key={v.version} className="reveal relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-10 top-6 grid size-6 place-items-center rounded-full ring-4 ring-background ${
                        latest
                          ? "bg-linear-to-b from-gold-200 to-gold-500 shadow-[0_0_18px_rgb(238_188_79/0.6)]"
                          : "bg-surface-3 shadow-[inset_0_0_0_1px_var(--color-border-strong)]"
                      }`}
                    >
                      <span className={`size-2 rounded-full ${latest ? "bg-on-accent" : "bg-subtle"}`} />
                    </span>
                    <article
                      aria-labelledby={`v-${versionSlug(v.version)}`}
                      className={`p-5 sm:p-6 ${latest ? "card-gold rounded-[1.25rem]" : "card"}`}
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <h2
                          id={`v-${versionSlug(v.version)}`}
                          className="font-display text-xl font-semibold tracking-tight"
                        >
                          <Link
                            href={`/download/${versionSlug(v.version)}`}
                            className="transition-colors hover:text-gold-200 hover:underline"
                          >
                            Version {v.version}
                          </Link>
                        </h2>
                        {latest ? (
                          <span className="chip chip-gold">
                            <span aria-hidden="true" className="live-dot size-1.5!" />
                            Latest
                          </span>
                        ) : null}
                      </div>
                      <ul className="mt-4 flex flex-wrap gap-2 text-sm" aria-label="Release details">
                        <li className="chip">
                          <Icon name="calendar" size={14} className="text-gold-300" />
                          <time dateTime={v.releasedAt}>{formatDate(v.releasedAt)}</time>
                        </li>
                        <li className="chip">{v.fileSize}</li>
                        <li className="chip">Android {v.minAndroid}+</li>
                      </ul>
                      {v.changes.length ? (
                        <div className="prose-content mt-5 text-[0.975rem]">
                          <ul>
                            {v.changes.map((c) => (
                              <li key={c}>{c}</li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <p className="mt-5 border-t border-white/6 pt-4 text-sm text-muted">
                          Changelog not published yet.
                        </p>
                      )}
                    </article>
                  </li>
                );
              })}
            </ol>
          )}
          <RelatedLinks path={PATH} />
        </div>
      </div>
    </>
  );
}
