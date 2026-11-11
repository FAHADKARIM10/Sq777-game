/**
 * Single source of truth for site-wide facts.
 *
 * Metadata, sitemap, robots, manifest and every JSON-LD block read from here.
 * Do NOT hardcode the domain, game name, version or dates anywhere else.
 *
 * Values marked {{TODO: verify}} are unknown facts about the game. Replace
 * them with verified values before launch. Helpers treat a value that still
 * contains "{{TODO" as missing and leave it out of structured data.
 */

const TODO = "{{TODO: verify}}" as const;

export const site = {
  /** Canonical origin. No trailing slash. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://sq777.live").replace(/\/+$/, ""),
  name: "Sq777",
  tagline: "Sq777 APK download, install guide and game updates for Android",
  /** 150-160 characters. */
  description:
    "Download the Sq777 APK for Android. Step-by-step install guide, version history, game list (slots, crash, Dragon Tiger, cards) and answers to common problems.",
  developer: "SQ Games Group",
  genre: ["Casino", "Card", "Slots", "Arcade", "Crash", "Fortune Gems", "Dragon Tiger"],
  platforms: ["Android"],
  operatingSystem: "Android",
  /** Latest APK version string, e.g. "1.2.3". */
  currentVersion: TODO as string,
  /** ISO date (YYYY-MM-DD) of the latest content/APK update. */
  updatedAt: TODO as string,
  /** Human-readable APK size, e.g. "48 MB". Download builds only. */
  fileSize: TODO as string | null,
  /** Minimum Android version, e.g. "5.0". */
  minAndroid: TODO as string,
  /** Minimum age to play. Real-money gaming: 18+. */
  minAge: 18,
  /** Currency for the free `offers` node in SoftwareApplication JSON-LD. */
  priceCurrency: "PKR",
  locale: "en_US",
  language: "en",
  twitter: null as string | null,
  /** Brand colours used by manifest / viewport / OG images. */
  themeColor: "#0b0f1a",
  backgroundColor: "#0b0f1a",
  /** Contact address shown on legal pages. */
  contactEmail: TODO as string,
} as const;

export type Site = typeof site;

/**
 * This is an independent fan/guide site, NOT the developer's official site.
 * The publisher is the site itself, named after its domain.
 */
export const publisher = {
  name: new URL(site.url).host,
  url: site.url,
} as const;

/** Homepage <title> (absolute, not templated). */
export const homeTitle = `${site.name} APK Download for Android – Install Guide & Updates`;

/** True when a config value is still an unfilled placeholder. */
export function isTodo(value: string | null | undefined): boolean {
  return value == null || value.includes("{{TODO");
}
