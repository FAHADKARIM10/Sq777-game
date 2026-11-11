import type { ReactNode } from "react";
import { PageIntro } from "@/components/PageIntro";
import { RelatedLinks } from "@/components/RelatedLinks";
import { site } from "@/lib/site.config";
import { formatDate } from "@/lib/versions";

/** Shared shell for (legal) pages: breadcrumbs, h1, last-updated date, prose, related links. */
export function LegalPage({
  path,
  label,
  title,
  lead,
  children,
}: {
  path: string;
  label: string;
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageIntro crumbs={[{ name: label, path }]} title={title} lead={lead}>
        <p className="mt-4 text-sm text-muted">
          Last updated: <time dateTime={site.legal.updatedAt}>{formatDate(site.legal.updatedAt)}</time>
        </p>
      </PageIntro>
      <div className="mx-auto max-w-3xl px-4 py-12">
        <div className="prose-content">{children}</div>
        <RelatedLinks path={path} heading="More information" />
      </div>
    </>
  );
}
