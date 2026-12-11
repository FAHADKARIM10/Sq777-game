import Image from "next/image";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";

/** Every screenshot is cropped to this size (phone status bar and browser bars removed). */
const WIDTH = 900;
const HEIGHT = 1336;

export type AppShot = {
  /** Unique on the page; used for the enlarge popover. */
  id: string;
  src: string;
  alt: string;
  kicker: string;
  icon: IconName;
  title: string;
};

/**
 * Screenshot in a phone bezel. Tapping it opens a full-size view using the native
 * popover API (no client JS; Escape and tapping outside close it).
 */
function Phone({ shot, className = "" }: { shot: AppShot; className?: string }) {
  const popoverId = `shot-${shot.id}`;
  return (
    <div className={`relative mx-auto ${className}`}>
      <div aria-hidden="true" className="shot-glow" />
      <button type="button" popoverTarget={popoverId} aria-label={`Enlarge screenshot: ${shot.title}`} className="phone group">
        <span className="phone-screen">
          <Image
            src={shot.src}
            alt={shot.alt}
            width={WIDTH}
            height={HEIGHT}
            sizes="260px"
            className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </span>
        <span aria-hidden="true" className="phone-zoom">
          <Icon name="expand" size={16} />
        </span>
      </button>

      <div id={popoverId} popover="auto" role="dialog" aria-label={shot.title} className="shot-popover">
        {/* Lazy: not fetched until the popover is opened. */}
        <Image src={shot.src} alt={shot.alt} width={WIDTH} height={HEIGHT} sizes="(max-width: 640px) 92vw, 560px" />
        <button type="button" popoverTarget={popoverId} popoverTargetAction="hide" aria-label="Close screenshot" className="shot-close">
          <Icon name="x" size={20} />
        </button>
      </div>
    </div>
  );
}

function Heading({ shot }: { shot: AppShot }) {
  return (
    <>
      <span className="chip chip-gold">
        <Icon name={shot.icon} size={14} />
        {shot.kicker}
      </span>
      <p className="mt-4 font-display text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl">{shot.title}</p>
    </>
  );
}

/** Wide card: phone on one side, short annotated notes on the other. */
export function ScreenshotSpotlight({
  shot,
  points,
  note,
  flip = false,
}: {
  shot: AppShot;
  points: readonly { label: string; text: ReactNode }[];
  note?: string;
  flip?: boolean;
}) {
  return (
    <figure className="not-prose card-gold reveal my-8 overflow-hidden rounded-[1.75rem] sm:my-10">
      <div className={`grid items-center ${flip ? "sm:grid-cols-[minmax(0,1fr)_auto]" : "sm:grid-cols-[auto_minmax(0,1fr)]"}`}>
        <div className={`shot-stage relative grid h-full grid-cols-[minmax(0,1fr)] place-items-center px-8 py-8 sm:px-9 sm:py-9 ${flip ? "sm:order-last" : ""}`}>
          <Phone shot={shot} className="w-56 max-w-full sm:w-52 md:w-60" />
        </div>
        <figcaption className="p-6 sm:p-7">
          <Heading shot={shot} />
          <ul className="mt-5 space-y-4">
            {points.map((p) => (
              <li key={p.label} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted">
                <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 rotate-45 rounded-[1px] bg-gold-400" />
                <span>
                  <strong className="block font-bold text-foreground">{p.label}</strong>
                  {p.text}
                </span>
              </li>
            ))}
          </ul>
          {note ? <p className="mt-5 border-t border-white/8 pt-4 text-sm leading-relaxed text-subtle">{note}</p> : null}
        </figcaption>
      </div>
    </figure>
  );
}

/** Two phones side by side, each with a one-paragraph caption. */
export function ScreenshotPair({ items, note }: { items: readonly { shot: AppShot; text: ReactNode }[]; note?: string }) {
  return (
    <div className="not-prose my-8 sm:my-10">
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map(({ shot, text }) => (
          <figure key={shot.id} className="card-gold reveal overflow-hidden rounded-[1.75rem]">
            <div className="shot-stage relative px-8 py-8">
              <Phone shot={shot} className="w-56 max-w-full" />
            </div>
            <figcaption className="p-6">
              <Heading shot={shot} />
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{text}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      {note ? <p className="mt-4 text-center text-sm text-subtle">{note}</p> : null}
    </div>
  );
}
