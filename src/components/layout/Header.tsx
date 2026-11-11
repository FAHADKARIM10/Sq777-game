import Link from "next/link";
import { mainNav } from "@/lib/routes";
import { site } from "@/lib/site.config";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-on-accent"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        {/* Accessible name = visible text (site.name); monogram is aria-hidden. */}
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-lg bg-accent text-sm font-extrabold text-on-accent"
          >
            {site.name.slice(0, 2).toUpperCase()}
          </span>
          <span>{site.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className={
                    item.path === "/download"
                      ? "ml-2 rounded-lg bg-accent px-4 py-2 font-semibold text-on-accent hover:bg-accent-hover"
                      : "rounded-lg px-3 py-2 text-muted hover:bg-surface hover:text-foreground"
                  }
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <MobileMenu>
          <nav aria-label="Mobile">
            <ul className="flex flex-col py-2">
              {mainNav.map((item) => (
                <li key={item.path}>
                  <Link href={item.path} className="block px-4 py-3 text-base hover:bg-surface-2">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </MobileMenu>
      </div>
    </header>
  );
}
