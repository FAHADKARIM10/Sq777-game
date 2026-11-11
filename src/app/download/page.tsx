import Link from "next/link";
import { DownloadButton } from "@/components/DownloadButton";
import { Faq } from "@/components/Faq";
import { InstallSteps } from "@/components/InstallSteps";
import { PageIntro } from "@/components/PageIntro";
import { RelatedLinks } from "@/components/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { Specs, type SpecRow } from "@/components/Specs";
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
        { label: "Version", value: v.version },
        { label: "Released", value: formatDate(v.releasedAt) },
        { label: "File size", value: v.fileSize },
        { label: "Requires", value: `Android ${v.minAndroid} or newer` },
        { label: "Developer", value: site.developer },
        { label: "SHA-256", value: v.sha256 ?? "Not published" },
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
        <div className="mt-8 flex flex-wrap items-center gap-4">
          {v ? (
            <DownloadButton href={v.downloadUrl} external note={`v${v.version} · ${v.fileSize} · Android ${v.minAndroid}+`}>
              Download {site.name} APK
            </DownloadButton>
          ) : (
            <p className="rounded-xl border border-border bg-surface px-4 py-3 text-muted">
              The download will be available here soon.
            </p>
          )}
          <Link href="#install" className="px-2 py-3 font-semibold underline-offset-4 hover:underline">
            How to install ↓
          </Link>
        </div>
      </PageIntro>

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-12">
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
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Specs rows={rows} title="Latest version" />
          </aside>
        ) : null}
      </div>
    </>
  );
}
