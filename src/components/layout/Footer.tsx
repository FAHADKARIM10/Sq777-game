import Link from "next/link";
import { legalNav, mainNav } from "@/lib/routes";
import { publisher, site } from "@/lib/site.config";

// Build-time year; static pages pick up the new year on the next deploy.
const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-3">
        <div>
          <p className="text-lg font-bold">{site.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {publisher.name} is an independent guide and download site. It is not owned by, operated by or
            affiliated with {site.developer}. Game names and trademarks belong to their owners.
          </p>
        </div>

        <nav aria-label="Site">
          <p className="text-sm font-semibold uppercase tracking-wide text-muted">Site</p>
          <ul className="mt-3 space-y-2">
            {mainNav.map((item) => (
              <li key={item.path}>
                <Link href={item.path} className="hover:text-accent hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              {/* Plain <a>: sitemap.xml is not a page route. */}
              <a href="/sitemap.xml" className="hover:text-accent hover:underline">
                Sitemap
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Legal">
          <p className="text-sm font-semibold uppercase tracking-wide text-muted">Legal</p>
          <ul className="mt-3 space-y-2">
            {legalNav.map((item) => (
              <li key={item.path}>
                <Link href={item.path} className="hover:text-accent hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-6xl space-y-2 px-4 py-6 text-sm text-muted">
          <p>
            <strong className="text-foreground">{site.minAge}+ only.</strong> {site.name} includes real-money
            games. Play responsibly, set limits, and never stake money you cannot afford to lose. Check whether
            online gaming is legal where you live before you play.
          </p>
          <p>
            © {YEAR} {publisher.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
