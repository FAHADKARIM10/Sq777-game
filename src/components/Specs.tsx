import { Icon } from "@/components/ui/Icon";
import { isTodo, site } from "@/lib/site.config";
import { formatDate } from "@/lib/versions";

export type SpecRow = {
  label: string;
  value: string | null | undefined;
  /** Key fact: value shown as a gold pill. */
  highlight?: boolean;
  /** Render the value in a monospace face (hashes). */
  mono?: boolean;
};

const PENDING = "To be confirmed";

export const defaultSpecs: SpecRow[] = [
  { label: "App name", value: site.appName },
  { label: "Version", value: isTodo(site.currentVersion) ? site.currentVersion : `V${site.currentVersion}`, highlight: true },
  { label: "APK size", value: site.fileSize, highlight: true },
  { label: "Android requirement", value: isTodo(site.minAndroid) ? site.minAndroid : `Android ${site.minAndroid} and above`, highlight: true },
  { label: "Developer", value: site.developer },
  { label: "Category", value: site.category },
  { label: "App type", value: site.appType },
  { label: "Last updated", value: isTodo(site.updatedAt) ? site.updatedAt : formatDate(site.updatedAt) },
  { label: "Country/Region", value: site.region },
  { label: "Games", value: site.gamesSummary },
  { label: "Age rating", value: `${site.minAge}+` },
  { label: "Price", value: "Free to download" },
];

/** Spec sheet styled as a premium two-column table. Unfilled {{TODO}} values show as "To be confirmed". */
export function Specs({
  rows = defaultSpecs,
  title = "SQ777 Game APK Technical Overview",
  className = "",
}: {
  rows?: readonly SpecRow[];
  title?: string;
  className?: string;
}) {
  return (
    <section aria-labelledby="specs-heading" className={`card overflow-hidden ${className}`}>
      <div className="relative flex items-center gap-3 border-b border-gold-400/25 bg-linear-to-r from-gold-400/12 via-gold-400/3 to-transparent px-5 py-4 sm:px-6">
        <span className="icon-tile" data-size="sm">
          <Icon name="file" size={18} />
        </span>
        <h2 id="specs-heading" className="font-display text-[0.95rem] font-semibold leading-snug tracking-tight sm:text-base">
          {title}
        </h2>
      </div>
      <dl className="text-sm">
        {rows.map((row) => {
          const pending = isTodo(row.value);
          return (
            <div
              key={row.label}
              className="grid grid-cols-[minmax(6.5rem,42%)_minmax(0,1fr)] items-center gap-4 border-b border-white/5 px-5 py-3 transition-colors last:border-0 even:bg-white/[0.018] hover:bg-gold-400/5 sm:px-6"
            >
              <dt className="text-muted">{row.label}</dt>
              <dd className="min-w-0 [overflow-wrap:anywhere]">
                {pending ? (
                  <span className="italic text-subtle">{PENDING}</span>
                ) : row.highlight ? (
                  <span className="chip chip-gold">{row.value}</span>
                ) : (
                  <span className={`font-semibold text-foreground ${row.mono ? "font-mono text-xs" : ""}`}>{row.value}</span>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
