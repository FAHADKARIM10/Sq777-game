import { isTodo, site } from "@/lib/site.config";

export type SpecRow = { label: string; value: string | null | undefined };

const PENDING = "To be confirmed";

export const defaultSpecs: SpecRow[] = [
  { label: "Version", value: site.currentVersion },
  { label: "Updated", value: site.updatedAt },
  { label: "File size", value: site.fileSize },
  { label: "Developer", value: site.developer },
  { label: "Platform", value: `${site.platforms.join(", ")}${isTodo(site.minAndroid) ? "" : ` ${site.minAndroid}+`}` },
  { label: "Genre", value: site.genre.join(", ") },
  { label: "Age rating", value: `${site.minAge}+` },
  { label: "Price", value: "Free to download" },
];

/** Spec sheet. Unfilled {{TODO}} values show as "To be confirmed". */
export function Specs({ rows = defaultSpecs, title = "App details" }: { rows?: readonly SpecRow[]; title?: string }) {
  return (
    <section aria-labelledby="specs-heading" className="rounded-xl border border-border bg-surface p-5">
      <h2 id="specs-heading" className="text-lg font-bold">
        {title}
      </h2>
      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
        {rows.map((row) => {
          const pending = isTodo(row.value);
          return (
            <div key={row.label} className="contents">
              <dt className="text-muted">{row.label}</dt>
              <dd className={`min-w-0 [overflow-wrap:anywhere] ${pending ? "italic text-muted" : "font-medium"}`}>{pending ? PENDING : row.value}</dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
