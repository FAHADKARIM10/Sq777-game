import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { RelatedLinks } from "@/components/RelatedLinks";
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
      <div className="mx-auto max-w-3xl px-4 py-12">
        {versions.length === 0 ? (
          <p className="text-muted">No releases have been published yet.</p>
        ) : (
          <ol className="relative space-y-10 border-l border-border pl-6">
            {versions.map((v) => (
              <li key={v.version} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] top-1.5 size-3 rounded-full ring-4 ring-background ${isLatest(v) ? "bg-accent" : "bg-border"}`}
                />
                <article aria-labelledby={`v-${versionSlug(v.version)}`}>
                  <h2 id={`v-${versionSlug(v.version)}`} className="text-xl font-bold">
                    <Link href={`/download/${versionSlug(v.version)}`} className="hover:text-accent hover:underline">
                      Version {v.version}
                    </Link>
                    {isLatest(v) ? (
                      <span className="ml-2 rounded bg-accent/15 px-1.5 py-0.5 align-middle text-xs font-semibold text-accent">
                        Latest
                      </span>
                    ) : null}
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    <time dateTime={v.releasedAt}>{formatDate(v.releasedAt)}</time> · {v.fileSize} · Android{" "}
                    {v.minAndroid}+
                  </p>
                  {v.changes.length ? (
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-muted marker:text-accent">
                      {v.changes.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-sm text-muted">Changelog not published yet.</p>
                  )}
                </article>
              </li>
            ))}
          </ol>
        )}
        <RelatedLinks path={PATH} />
      </div>
    </>
  );
}
