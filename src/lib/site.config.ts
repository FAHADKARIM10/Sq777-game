/**
 * Single source of truth for site-wide facts.
 *
 * Metadata, sitemap, robots, manifest and every JSON-LD block read from here.
 * Do NOT hardcode the domain, game name, version or dates anywhere else.
 * Version facts are derived from the newest entry in lib/versions.ts.
 *
 * Values marked {{TODO: verify}} are unknown facts about the game. Helpers
 * treat any value containing "{{TODO" as missing and leave it out of
 * structured data.
 */
import { latestVersion } from "@/lib/versions";

const TODO = "{{TODO: verify}}" as const;

export const site = {
  /**
   * ⚠ DEMO MODE. While true: every page is noindex, robots.txt blocks all
   * crawlers, and a "demo data" banner is shown. Set to false only after
   * versions.ts and the DEMO values below are replaced with real details.
   */
  demoMode: true,

  /** Canonical origin. No trailing slash. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://sq777.live").replace(/\/+$/, ""),
  name: "Sq777",
  tagline: "Sq777 APK download, install guide and game updates for Android",
  /** 150-160 characters. */
  description:
    "Download SQ777 Game V2.0 for Android (29 MB, Android 5.0+). Install guide, JazzCash and Easypaisa deposits and withdrawals, casual and card games, safety tips.",
  /** Official app name as listed by the developer. */
  appName: "SQ777 Game",
  developer: "SQ777 Game",
  /** App category as listed by the developer. */
  category: "Gaming / Real Earning App",
  /** App type as described by the developer. */
  appType: "Real earning free game for Android and iOS users",
  /** Country/region the app targets. */
  region: "Pakistan",
  genre: ["Casual", "Card", "Quick-result"],
  /** Human-readable game list for the spec table. */
  gamesSummary: "Casual, card and quick-result games",
  platforms: ["Android"],
  operatingSystem: "Android",
  /** Latest APK version string (from versions.ts). */
  currentVersion: (latestVersion?.version ?? TODO) as string,
  /** ISO date (YYYY-MM-DD) of the latest APK release (from versions.ts). */
  updatedAt: (latestVersion?.releasedAt ?? TODO) as string,
  /** Human-readable APK size (from versions.ts). */
  fileSize: (latestVersion?.fileSize ?? TODO) as string | null,
  /** Minimum Android version (from versions.ts). */
  minAndroid: (latestVersion?.minAndroid ?? TODO) as string,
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
  /** DEMO: contact address shown on legal pages. */
  contactEmail: "contact@sq777.live" as string,
  /** Legal-page facts. */
  legal: {
    /** DEMO: who operates this website. */
    operatorName: "the sq777.live team",
    /** DEMO: country whose law governs the Terms. */
    country: "Pakistan",
    /** DEMO: ISO date the legal pages were last revised. */
    updatedAt: "2026-11-01",
  },
} as const;

export type Site = typeof site;

/**
 * This is an independent guide site, NOT the developer's official site.
 * The publisher is the site itself, named after its domain.
 */
export const publisher = {
  name: new URL(site.url).host,
  url: site.url,
} as const;

/** Homepage <title> (absolute, not templated). */
export const homeTitle = `${site.appName} v${site.currentVersion} Download for Android (${site.updatedAt.slice(0, 4)})`;

/** True when a config value is still an unfilled placeholder. */
export function isTodo(value: string | null | undefined): boolean {
  return value == null || value.includes("{{TODO");
}
