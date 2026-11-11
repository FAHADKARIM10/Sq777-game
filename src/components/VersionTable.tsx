import Link from "next/link";
import { formatDate, isLatest, versionSlug, versions } from "@/lib/versions";

/** Version archive table. Each row links to its /download/[version] page. */
export function VersionTable({ headingId = "versions", title = "All versions" }: { headingId?: string; title?: string }) {
  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} className="text-2xl font-bold">
        {title}
      </h2>
      {versions.length === 0 ? (
        <p className="mt-4 text-muted">No versions published yet.</p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-xl border border-border" tabIndex={0} aria-label={`${title} table`}>
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-surface-2 text-foreground">
              <tr>
                <th scope="col" className="px-4 py-3">Version</th>
                <th scope="col" className="px-4 py-3">Released</th>
                <th scope="col" className="px-4 py-3">Size</th>
                <th scope="col" className="px-4 py-3">Android</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-surface">
              {versions.map((v) => (
                <tr key={v.version}>
                  <th scope="row" className="px-4 py-3 font-semibold">
                    <Link href={`/download/${versionSlug(v.version)}`} className="text-accent underline-offset-4 hover:underline">
                      v{v.version}
                    </Link>
                    {isLatest(v) ? (
                      <span className="ml-2 rounded bg-accent/15 px-1.5 py-0.5 text-xs font-semibold text-accent">Latest</span>
                    ) : null}
                  </th>
                  <td className="px-4 py-3 text-muted">
                    <time dateTime={v.releasedAt}>{formatDate(v.releasedAt)}</time>
                  </td>
                  <td className="px-4 py-3 text-muted">{v.fileSize}</td>
                  <td className="px-4 py-3 text-muted">{v.minAndroid}+</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
