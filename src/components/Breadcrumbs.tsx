import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { Icon } from "@/components/ui/Icon";
import { breadcrumbSchema, type BreadcrumbItem } from "@/lib/schema";

/**
 * Visible breadcrumbs + matching BreadcrumbList JSON-LD from one array.
 * Pass the trail WITHOUT Home; Home is prepended. Last item = current page.
 * Not used on "/".
 */
export function Breadcrumbs({ items }: { items: readonly BreadcrumbItem[] }) {
  const trail: BreadcrumbItem[] = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <nav aria-label="Breadcrumb" className="text-sm">
        <ol className="inline-flex max-w-full flex-wrap items-center gap-x-1.5 gap-y-1 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5">
          {trail.map((item, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={item.path} className="flex min-w-0 items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="truncate font-semibold text-gold-200">
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link href={item.path} className="text-muted transition-colors hover:text-foreground">
                      {item.name}
                    </Link>
                    <Icon name="chevron-right" size={14} className="text-subtle" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
