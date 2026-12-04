import Link from "next/link";
import { notFound } from "next/navigation";
import { DownloadButton } from "@/components/DownloadButton";
import { InstallSteps } from "@/components/InstallSteps";
import { PageIntro } from "@/components/PageIntro";
import { RelatedLinks } from "@/components/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { Specs } from "@/components/Specs";
import { Icon } from "@/components/ui/Icon";
import { softwareApplicationSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site.config";
import { formatDate, getVersionBySlug, isLatest, latestVersion, versionSlug, versions } from "@/lib/versions";

// Unknown versions are a hard 404, never an empty 200.
export const dynamicParams = false;

export function generateStaticParams() {
  return versions.map((v) => ({ version: versionSlug(v.version) }));
}

export async function generateMetadata({ params }: PageProps<"/download/[version]">) {
  const { version } = await params;
  const v = getVersionBySlug(version);
  if (!v) notFound();
  return buildMetadata({
    title: `${site.name} APK v${v.version} Download`,
    description: `Download ${site.name} APK version ${v.version} for Android, released ${formatDate(v.releasedAt)}. File size ${v.fileSize}, changelog and install steps.`,
    path: `/download/${version}`,
  });
}

export default async function VersionPage({ params }: PageProps<"/download/[version]">) {
  const { version } = await params;
  const v = getVersionBySlug(version);
  if (!v) notFound();

  const path = `/download/${version}`;
  const latest = isLatest(v);
  const idx = versions.indexOf(v);
  const neighbours = [versions[idx - 1], versions[idx + 1]].filter((x) => x !== undefined);

  return (
    <>
      <JsonLd data={softwareApplicationSchema(v, path)} />
      <PageIntro
        crumbs={[
          { name: "Download", path: "/download" },
          { name: `v${v.version}`, path },
        ]}
        title={`${site.name} APK v${v.version}`}
        lead={`Released ${formatDate(v.releasedAt)}. ${latest ? "This is the latest version." : "This is an older version."}`}
      >
        {!latest && latestVersion ? (
          <p className="mt-6 flex max-w-2xl items-center gap-3 rounded-2xl border border-gold-400/40 bg-gold-400/10 px-4 py-3 text-sm">
            <Icon name="info" size={18} className="shrink-0 text-gold-300" />
            <span>
              A newer version is available:{" "}
              <Link href="/download" className="link-gold font-semibold">
                download v{latestVersion.version}
              </Link>
              .
            </span>
          </p>
        ) : null}
        <div className="enter enter-d1 mt-9">
          <DownloadButton
            href={v.downloadUrl}
            external
            note={`${v.fileSize} · Android ${v.minAndroid}+`}
            className="w-full sm:w-auto"
          >
            Download v{v.version}
          </DownloadButton>
        </div>
        <p className="enter enter-d2 mt-5 flex items-center gap-2 text-sm text-muted">
          <Icon name="shield" size={16} className="shrink-0 text-emerald" />
          The button opens the official {site.appName} website ({new URL(v.downloadUrl).host}).
        </p>
      </PageIntro>

      <div className="shell grid gap-14 py-14 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-16">
          <section aria-labelledby="changes" className="prose-content">
            <h2 id="changes">What’s new in v{v.version}</h2>
            {v.changes.length ? (
              <ul>
                {v.changes.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            ) : (
              <p>The developer has not published a changelog for this version yet.</p>
            )}
            <p>
              See every release on the <Link href="/updates">updates page</Link>.
            </p>
          </section>
          <InstallSteps />
          <RelatedLinks
            path={path}
            heading="Other versions"
            extra={neighbours.map((n) => ({
              path: `/download/${versionSlug(n.version)}`,
              label: `${site.name} v${n.version}`,
              blurb: `Released ${formatDate(n.releasedAt)} · ${n.fileSize}`,
            }))}
          />
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Specs
            title="File details"
            rows={[
              { label: "Version", value: v.version, highlight: true },
              { label: "Released", value: formatDate(v.releasedAt) },
              { label: "File size", value: v.fileSize, highlight: true },
              { label: "Requires", value: `Android ${v.minAndroid} or newer`, highlight: true },
              { label: "Developer", value: site.developer },
              { label: "SHA-256", value: v.sha256 ?? "Not published", mono: Boolean(v.sha256) },
            ]}
          />
        </aside>
      </div>
    </>
  );
}
