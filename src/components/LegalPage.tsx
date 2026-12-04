import type { ReactNode } from "react";
import { PageIntro } from "@/components/PageIntro";
import { RelatedLinks } from "@/components/RelatedLinks";
import { Icon } from "@/components/ui/Icon";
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
        <p className="chip mt-6">
          <Icon name="calendar" size={14} className="text-gold-300" />
          Last updated: <time dateTime={site.legal.updatedAt}>{formatDate(site.legal.updatedAt)}</time>
        </p>
      </PageIntro>
      <div className="shell py-12">
        <div className="max-w-3xl">
          <div className="card px-5 py-8 sm:px-10 sm:py-10">
            <div className="prose-content">{children}</div>
          </div>
          <RelatedLinks path={path} heading="More information" />
        </div>
      </div>
    </>
  );
}
