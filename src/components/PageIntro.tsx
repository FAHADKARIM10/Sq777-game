import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import type { BreadcrumbItem } from "@/lib/schema";

/** Breadcrumbs + the page's single <h1> + optional lead paragraph. */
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
    <header className="border-b border-border bg-linear-to-b from-surface to-background">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{title}</h1>
        {lead ? <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{lead}</p> : null}
        {children}
      </div>
    </header>
  );
}
