import { Icon, type IconName } from "@/components/ui/Icon";
import { mainNav } from "@/lib/routes";
import { site } from "@/lib/site.config";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";
import { Wordmark } from "./Wordmark";

const NAV_ICONS: Record<string, IconName> = {
  "/download": "download",
  "/guides": "book",
  "/updates": "refresh",
  "/faq": "help",
  "/blog": "pen",
};

const links = mainNav.filter((item) => item.path !== "/download");
const download = mainNav.find((item) => item.path === "/download");

export function Header() {
  return (
    <header className="site-header sticky top-0 z-40">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-3 focus:py-2 focus:font-semibold focus:text-on-accent"
      >
        Skip to content
      </a>
      {/* No positioned wrapper here: the mobile panel anchors to the <header>. */}
      <div className="shell flex h-18 items-center justify-between gap-4">
        <Wordmark idPrefix="hdr" />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map((item) => (
              <li key={item.path}>
                <NavLink
                  href={item.path}
                  className="nav-link block rounded-lg px-3.5 py-2.5 text-[0.9375rem] font-semibold text-muted transition-colors hover:text-foreground aria-[current=page]:text-foreground"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            {download ? (
              <li className="ml-3">
                <NavLink href={download.path} className="btn btn-gold btn-sm">
                  <Icon name="download" size={16} strokeWidth={2.2} className="btn-nudge" />
                  {download.label}
                </NavLink>
              </li>
            ) : null}
          </ul>
        </nav>

        <MobileMenu>
          <nav aria-label="Mobile">
            <ul className="grid gap-1">
              {links.map((item) => (
                <li key={item.path}>
                  <NavLink
                    href={item.path}
                    className="group flex items-center gap-3.5 rounded-xl px-3 py-3 text-base font-semibold text-foreground transition-colors hover:bg-white/5 aria-[current=page]:bg-gold-400/10 aria-[current=page]:text-gold-200"
                  >
                    <span className="icon-tile" data-size="sm">
                      <Icon name={NAV_ICONS[item.path] ?? "sparkle"} size={18} />
                    </span>
                    <span className="flex-1">{item.label}</span>
                    <Icon
                      name="chevron-right"
                      size={18}
                      className="text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-gold-300"
                    />
                  </NavLink>
                </li>
              ))}
            </ul>
            {download ? (
              <NavLink href={download.path} className="btn btn-gold mt-4 w-full">
                <Icon name="download" size={18} strokeWidth={2.2} />
                {download.label} {site.name} APK
              </NavLink>
            ) : null}
            <p className="mt-4 text-center text-xs text-subtle">
              {site.minAge}+ only · Independent guide · Play responsibly
            </p>
          </nav>
        </MobileMenu>
      </div>
    </header>
  );
}
