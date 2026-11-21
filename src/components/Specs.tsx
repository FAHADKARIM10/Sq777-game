import { isTodo, site } from "@/lib/site.config";
import { formatDate } from "@/lib/versions";

export type SpecRow = { label: string; value: string | null | undefined };

const PENDING = "To be confirmed";

export const defaultSpecs: SpecRow[] = [
  { label: "App name", value: site.appName },
  { label: "Version", value: isTodo(site.currentVersion) ? site.currentVersion : `V${site.currentVersion}` },
  { label: "APK size", value: site.fileSize },
  { label: "Android requirement", value: isTodo(site.minAndroid) ? site.minAndroid : `Android ${site.minAndroid} and above` },
  { label: "Developer", value: site.developer },
  { label: "Category", value: site.category },
  { label: "App type", value: site.appType },
  { label: "Last updated", value: isTodo(site.updatedAt) ? site.updatedAt : formatDate(site.updatedAt) },
  { label: "Country/Region", value: site.region },
  { label: "Games", value: site.genre.join(", ") },
  { label: "Age rating", value: `${site.minAge}+` },
  { label: "Price", value: "Free to download" },
];

/** Spec sheet. Unfilled {{TODO}} values show as "To be confirmed". */
export function Specs({ rows = defaultSpecs, title = "SQ777 Game APK Technical Overview" }: { rows?: readonly SpecRow[]; title?: string }) {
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
