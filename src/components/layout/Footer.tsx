import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { legalNav, mainNav } from "@/lib/routes";
import { publisher, site } from "@/lib/site.config";
import { Wordmark } from "./Wordmark";

// Build-time year; static pages pick up the new year on the next deploy.
const YEAR = new Date().getFullYear();

const linkCls =
  "group inline-flex items-center gap-1.5 py-1 text-[0.9375rem] text-muted transition-colors hover:text-gold-200";

const Arrow = () => (
  <Icon
    name="arrow-right"
    size={14}
    className="-ml-5 opacity-0 transition-all duration-300 group-hover:ml-0 group-hover:opacity-100"
  />
);

export function Footer() {
  return (
    <footer className="relative isolate mt-24 overflow-hidden border-t border-white/5 bg-[#07060b]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold-400/50 to-transparent" />
        <div className="absolute -top-48 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(238_188_79/0.09),transparent)]" />
      </div>

      <div className="shell grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.8fr_1.25fr] lg:gap-10 lg:py-16">
        <div className="sm:col-span-2 lg:col-span-1">
          <Wordmark idPrefix="ftr" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            {publisher.name} is an independent guide and download site. It is not owned by, operated by or
            affiliated with {site.developer}. Game names and trademarks belong to their owners.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Site principles">
            <li className="chip">
              <Icon name="shield" size={14} className="text-emerald" />
              Independent
            </li>
            <li className="chip">
              <Icon name="ban" size={14} className="text-ruby" />
              No modded APKs
            </li>
          </ul>
        </div>

        <nav aria-label="Site">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-foreground">Site</p>
          <ul className="mt-4 space-y-1.5">
            {mainNav.map((item) => (
              <li key={item.path}>
                <Link href={item.path} className={linkCls}>
                  <Arrow />
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              {/* Plain <a>: sitemap.xml is not a page route. */}
              <a href="/sitemap.xml" className={linkCls}>
                <Arrow />
                Sitemap
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Legal">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-foreground">Legal</p>
          <ul className="mt-4 space-y-1.5">
            {legalNav.map((item) => (
              <li key={item.path}>
                <Link href={item.path} className={linkCls}>
                  <Arrow />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="card self-start p-5 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-ruby/70 font-display text-sm font-bold text-[#ffc2cb]"
            >
              {site.minAge}+
            </span>
            <p className="font-display text-sm font-semibold">Play responsibly</p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            <strong className="text-foreground">{site.minAge}+ only.</strong> {site.name} includes real-money games.
            Play responsibly, set limits, and never stake money you cannot afford to lose. Check whether online gaming
            is legal where you live before you play.
          </p>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="shell flex flex-col gap-2 py-6 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {YEAR} {publisher.name}. All rights reserved.
          </p>
          <p>Independent {site.name} guide · Not the official app</p>
        </div>
      </div>
    </footer>
  );
}
