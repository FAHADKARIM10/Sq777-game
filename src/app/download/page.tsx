import Link from "next/link";
import { DownloadButton } from "@/components/DownloadButton";
import { Faq } from "@/components/Faq";
import { InstallSteps } from "@/components/InstallSteps";
import { PageIntro } from "@/components/PageIntro";
import { RelatedLinks } from "@/components/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { Specs, type SpecRow } from "@/components/Specs";
import { Icon } from "@/components/ui/Icon";
import { VersionTable } from "@/components/VersionTable";
import { downloadFaqs } from "@/lib/faqs";
import { softwareApplicationSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site.config";
import { formatDate, latestVersion } from "@/lib/versions";

const PATH = "/download";

export const metadata = buildMetadata({
  title: `Download ${site.name} APK for Android (Latest Version)`,
  description: `Download the latest ${site.name} APK for Android. Version details, file size, step-by-step install guide, older versions and fixes for common install errors.`,
  path: PATH,
});

export default function DownloadPage() {
  const v = latestVersion;
  const rows: SpecRow[] = v
    ? [
        { label: "Version", value: v.version, highlight: true },
        { label: "Released", value: formatDate(v.releasedAt) },
        { label: "File size", value: v.fileSize, highlight: true },
        { label: "Requires", value: `Android ${v.minAndroid} or newer`, highlight: true },
        { label: "Developer", value: site.developer },
        { label: "SHA-256", value: v.sha256 ?? "Not published", mono: Boolean(v.sha256) },
        { label: "Price", value: "Free" },
      ]
    : [];

  return (
    <>
      <JsonLd data={v ? softwareApplicationSchema(v, PATH) : softwareApplicationSchema()} />
      <PageIntro
        crumbs={[{ name: "Download", path: PATH }]}
        title={`Download ${site.name} APK for Android`}
        lead={`Get the latest version of ${site.name}, check the file details, and follow the install steps below. ${site.minAge}+ only.`}
      >
        <div className="enter enter-d1 mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
          {v ? (
            <DownloadButton
              href={v.downloadUrl}
              external
              note={`v${v.version} · ${v.fileSize} · Android ${v.minAndroid}+`}
              className="w-full sm:w-auto"
            >
              Download {site.name} APK
            </DownloadButton>
          ) : (
            <p className="card px-5 py-4 text-muted">The download will be available here soon.</p>
          )}
          <Link href="#install" className="btn btn-ghost min-h-15 w-full px-6 sm:w-auto">
            How to install
            <Icon name="arrow-down" size={18} className="text-gold-300" />
          </Link>
        </div>
        {v ? (
          <p className="enter enter-d2 mt-5 flex items-center gap-2 text-sm text-muted">
            <Icon name="shield" size={16} className="shrink-0 text-emerald" />
            The button opens the official {site.appName} website ({new URL(v.downloadUrl).host}).
          </p>
        ) : null}
      </PageIntro>

      <div className="shell grid gap-14 py-14 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-16">
          <InstallSteps />
          <VersionTable />
          <section aria-labelledby="safety" className="prose-content">
            <h2 id="safety">Check the file before you install</h2>
            <p>
              Only install APKs from a source you trust. If a SHA-256 checksum is listed above, you can compare it with
              the file on your phone using a free hash-checker app: if the two values differ, delete the file. Be wary of
              “modded” versions that promise unlimited coins or guaranteed wins. They are scams that can take over your
              account.
            </p>
            <p>
              {site.name} is made by {site.developer}. This site is an independent guide and is not affiliated with the
              developer. See our <Link href="/about">About page</Link> for how we handle files.
            </p>
          </section>
          <Faq items={downloadFaqs} title="Install problems and fixes" headingId="troubleshooting" />
          <RelatedLinks path={PATH} />
        </div>
        {rows.length > 0 ? (
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Specs rows={rows} title="Latest version" />
          </aside>
        ) : null}
      </div>
    </>
  );
}
