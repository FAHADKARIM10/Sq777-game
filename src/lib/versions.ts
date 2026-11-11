/**
 * APK version archive. Newest first. Drives /download, /download/[version],
 * /updates, the sitemap and SoftwareApplication JSON-LD.
 *
 * ⚠ DEMO DATA: every entry below has `demo: true` and invented values.
 * Replace with real releases, then set `demoMode: false` in site.config.ts.
 */

export type Version = {
  /** Semantic version string as shown in the app, e.g. "1.2.0". */
  version: string;
  /** ISO date (YYYY-MM-DD). */
  releasedAt: string;
  /** Human-readable size, e.g. "48 MB". */
  fileSize: string;
  /** Minimum Android version, e.g. "7.0". */
  minAndroid: string;
  /** SHA-256 of the APK. Never invent this; null = "Not published". */
  sha256: string | null;
  /** Direct APK URL (external host recommended). */
  downloadUrl: string;
  /** Changelog bullet points. */
  changes: string[];
  demo?: boolean;
};

const DEMO_APK_URL = "https://example.com/sq777-demo.apk";

export const versions: Version[] = [
  {
    version: "1.3.0",
    releasedAt: "2026-10-28",
    fileSize: "52 MB",
    minAndroid: "7.0",
    sha256: null,
    downloadUrl: DEMO_APK_URL,
    changes: [
      "Demo: new crash game added to the lobby",
      "Demo: faster loading on the home screen",
      "Demo: fixed a bug where the wallet balance did not refresh after a win",
    ],
    demo: true,
  },
  {
    version: "1.2.1",
    releasedAt: "2026-09-15",
    fileSize: "50 MB",
    minAndroid: "7.0",
    sha256: null,
    downloadUrl: DEMO_APK_URL,
    changes: ["Demo: stability fixes for Android 14", "Demo: improved Dragon Tiger table animations"],
    demo: true,
  },
  {
    version: "1.2.0",
    releasedAt: "2026-08-02",
    fileSize: "49 MB",
    minAndroid: "6.0",
    sha256: null,
    downloadUrl: DEMO_APK_URL,
    changes: [
      "Demo: redesigned game lobby with categories",
      "Demo: added deposit history screen",
      "Demo: reduced battery usage during long sessions",
    ],
    demo: true,
  },
  {
    version: "1.1.0",
    releasedAt: "2026-06-20",
    fileSize: "46 MB",
    minAndroid: "6.0",
    sha256: null,
    downloadUrl: DEMO_APK_URL,
    changes: ["Demo: new slot titles", "Demo: account security improvements"],
    demo: true,
  },
];

/** URL slug for a version: "1.2.0" -> "v1-2-0" (no dots in path segments). */
export function versionSlug(version: string): string {
  return `v${version.replace(/\./g, "-")}`;
}

export function getVersionBySlug(slug: string): Version | undefined {
  return versions.find((v) => versionSlug(v.version) === slug);
}

export const latestVersion: Version | undefined = versions[0];

export function isLatest(v: Version): boolean {
  return latestVersion?.version === v.version;
}

/** "28 Oct 2026" — fixed locale/timezone so server output is deterministic. */
export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
