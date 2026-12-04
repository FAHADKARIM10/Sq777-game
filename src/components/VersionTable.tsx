import Link from "next/link";
import { formatDate, isLatest, versionSlug, versions } from "@/lib/versions";

/** Version archive table. Each row links to its /download/[version] page. */
export function VersionTable({
  headingId = "versions",
  title = "All versions",
}: {
  headingId?: string;
  title?: string;
}) {
  return (
    <section aria-labelledby={headingId}>
      <p className="eyebrow mb-3">Release archive</p>
      <h2 id={headingId} className="font-display text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      {versions.length === 0 ? (
        <p className="mt-4 text-muted">No versions published yet.</p>
      ) : (
        <>
          {/* Phones: one card per release instead of a sideways-scrolling table. */}
          <ul className="mt-6 space-y-3 sm:hidden">
            {versions.map((v) => {
              const latest = isLatest(v);
              return (
                <li key={v.version} className={`reveal p-4 ${latest ? "card-gold rounded-[1.25rem]" : "card"}`}>
                  <div className="flex items-center justify-between gap-3">
                    <Link
                      href={`/download/${versionSlug(v.version)}`}
                      className="font-display text-lg font-semibold text-gold-200 underline-offset-4 hover:underline"
                    >
                      v{v.version}
                    </Link>
                    {latest ? (
                      <span className="chip chip-gold">
                        <span aria-hidden="true" className="live-dot size-1.5!" />
                        Latest
                      </span>
                    ) : null}
                  </div>
                  <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-white/6 pt-4 text-sm">
                    <div>
                      <dt className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-subtle">Released</dt>
                      <dd className="mt-1 text-muted">
                        <time dateTime={v.releasedAt}>{formatDate(v.releasedAt)}</time>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-subtle">Size</dt>
                      <dd className="mt-1 font-semibold text-foreground">{v.fileSize}</dd>
                    </div>
                    <div>
                      <dt className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-subtle">Android</dt>
                      <dd className="mt-1 text-muted">{v.minAndroid}+</dd>
                    </div>
                  </dl>
                </li>
              );
            })}
          </ul>
          <div
            className="table-shell reveal mt-6 hidden sm:block"
            tabIndex={0}
            role="region"
            aria-label={`${title} table`}
          >
            <table className="data-table min-w-[540px]">
              <thead>
                <tr>
                  <th scope="col">Version</th>
                  <th scope="col">Released</th>
                  <th scope="col">Size</th>
                  <th scope="col">Android</th>
                </tr>
              </thead>
              <tbody>
                {versions.map((v) => {
                  const latest = isLatest(v);
                  return (
                    <tr key={v.version} className={latest ? "bg-gold-400/[0.04]!" : undefined}>
                      <th scope="row" className={latest ? "shadow-[inset_3px_0_0_var(--color-gold-400)]" : undefined}>
                        <span className="flex items-center gap-3">
                          <Link
                            href={`/download/${versionSlug(v.version)}`}
                            className="font-display text-[0.95rem] font-semibold text-gold-200 underline-offset-4 hover:text-gold-100 hover:underline"
                          >
                            v{v.version}
                          </Link>
                          {latest ? (
                            <span className="chip chip-gold px-2! py-0.5! text-[0.68rem]!">
                              <span aria-hidden="true" className="live-dot size-1.5!" />
                              Latest
                            </span>
                          ) : null}
                        </span>
                      </th>
                      <td>
                        <time dateTime={v.releasedAt}>{formatDate(v.releasedAt)}</time>
                      </td>
                      <td className="font-semibold text-foreground!">{v.fileSize}</td>
                      <td>{v.minAndroid}+</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
