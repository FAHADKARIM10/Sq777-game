import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Backdrop } from "@/components/ui/Backdrop";
import type { BreadcrumbItem } from "@/lib/schema";

/** Breadcrumbs + the page's single <h1> + optional lead paragraph, on the shared hero backdrop. */
export function PageIntro({
  crumbs,
  title,
  lead,
  children,
}: {
  crumbs: readonly BreadcrumbItem[];
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="relative isolate overflow-hidden">
      <Backdrop />
      <div className="shell pb-12 pt-8 sm:pb-16 sm:pt-12">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-6 max-w-4xl font-display text-[clamp(1.85rem,1.2rem+2.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
          {title}
        </h1>
        {lead ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{lead}</p> : null}
        {children}
      </div>
    </header>
  );
}
