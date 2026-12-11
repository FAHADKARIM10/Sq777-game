import Image from "next/image";
import { Icon, Suit, type SuitName } from "@/components/ui/Icon";
import { isTodo, site } from "@/lib/site.config";
import { formatDate } from "@/lib/versions";

const FLOATERS: { suit: SuitName; cls: string; delay: string; tone: string }[] = [
  { suit: "spade", cls: "-left-6 top-14", delay: "0s", tone: "text-foreground/80" },
  { suit: "heart", cls: "-right-5 top-28", delay: "-1.5s", tone: "text-ruby" },
  { suit: "diamond", cls: "-left-4 bottom-24", delay: "-3s", tone: "text-gold-300" },
  { suit: "club", cls: "-right-7 bottom-12", delay: "-4.5s", tone: "text-violet" },
];

/** Hero emblem card: the app's logo, app name and the current version. */
export function HeroShowcase() {
  const version = isTodo(site.currentVersion) ? null : `V${site.currentVersion}`;
  const updated = isTodo(site.updatedAt) ? null : formatDate(site.updatedAt);

  return (
    <div className="enter enter-d2 relative mx-auto w-full max-w-md lg:max-w-none">
      {FLOATERS.map((f) => (
        <span
          key={f.suit}
          aria-hidden="true"
          style={{ animationDelay: f.delay }}
          className={`anim-float absolute z-10 hidden size-12 place-items-center rounded-2xl border border-white/10 bg-surface-2/80 shadow-xl shadow-black/50 backdrop-blur-md sm:grid ${f.cls} ${f.tone}`}
        >
          <Suit name={f.suit} size={20} />
        </span>
      ))}

      <div className="card-gold relative isolate overflow-hidden rounded-[2rem] p-5 sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_0%,rgb(238_188_79/0.16),transparent_60%)]" />
          <div className="hero-grid absolute inset-0 opacity-70" />
        </div>

        <div aria-hidden="true" className="relative mx-auto grid size-44 place-items-center sm:size-60">
          <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 size-full">
            <circle cx="100" cy="100" r="97" fill="none" stroke="rgba(238,188,79,0.55)" strokeWidth="1" strokeDasharray="2 7" />
            <circle cx="100" cy="3" r="3" fill="#f6d27a" />
            <circle cx="197" cy="100" r="2" fill="#a48bff" />
            <circle cx="100" cy="197" r="3" fill="#f6d27a" />
            <circle cx="3" cy="100" r="2" fill="#a48bff" />
          </svg>
          <svg viewBox="0 0 200 200" className="spin-slow-reverse absolute inset-5 size-[calc(100%-2.5rem)]">
            <circle cx="100" cy="100" r="98" fill="none" stroke="rgba(164,139,255,0.35)" strokeWidth="1" strokeDasharray="30 12 4 12" />
          </svg>
          <div className="absolute inset-8 rounded-full bg-[radial-gradient(closest-side,rgb(238_188_79/0.42),transparent)]" />
          {/* The app's own artwork; "lighten" drops its near-black backdrop into the card. */}
          <Image
            src="/images/sq777-game-logo.webp"
            alt=""
            width={640}
            height={640}
            sizes="(max-width: 640px) 160px, 220px"
            loading="eager"
            className="hero-logo anim-float relative size-40 sm:size-[13.75rem]"
          />
        </div>

        <div className="mt-4 text-center">
          <p className="font-display text-2xl font-semibold tracking-tight">{site.appName}</p>
          <p className="mt-1.5 text-sm text-muted">{site.category}</p>
        </div>

        <ul className="mt-6 flex flex-wrap justify-center gap-2" aria-label="Release details">
          {version ? <li className="chip chip-gold">{version}</li> : null}
          {updated ? (
            <li className="chip">
              <Icon name="calendar" size={14} className="text-gold-300" />
              Updated {updated}
            </li>
          ) : null}
          <li className="chip">Free to download</li>
        </ul>

        {version ? (
          <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-black/30 px-4 py-3 text-sm">
            <span className="flex items-center gap-2.5 text-muted">
              <span aria-hidden="true" className="live-dot" />
              Latest version listed
            </span>
            <span className="font-display font-semibold text-gold-200">{version}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
