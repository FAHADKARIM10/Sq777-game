import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";
import { site } from "@/lib/site.config";

/** "Sq" + gold "777": splits the site name at its first digit. Text content stays site.name. */
function splitName(name: string): [string, string] {
  const i = name.search(/\d/);
  return i <= 0 ? [name, ""] : [name.slice(0, i), name.slice(i)];
}

/** Logo link: chip emblem + wordmark. Accessible name = the visible text. */
export function Wordmark({ idPrefix, tagline = "APK Guide" }: { idPrefix: string; tagline?: string }) {
  const [letters, digits] = splitName(site.name);
  return (
    <Link href="/" className="group flex items-center gap-3 rounded-xl">
      <BrandMark
        idPrefix={idPrefix}
        className="size-10 shrink-0 transition-transform duration-700 ease-premium group-hover:rotate-[24deg]"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.15rem] font-bold uppercase tracking-tight">
          {letters}
          <span className="text-gold">{digits}</span>
        </span>
        <span className="mt-1 text-[0.6rem] font-bold uppercase tracking-[0.26em] text-subtle">{tagline}</span>
      </span>
    </Link>
  );
}
