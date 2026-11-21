/**
 * APK version archive. Newest first. Drives /download, /download/[version],
 * /updates, the sitemap and SoftwareApplication JSON-LD.
 *
 * v2.0 facts (size, Android requirement, release date) are real, supplied by
 * the site owner on 2026-11-21. The download link points to the official SQ777 Game site.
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

/** Official SQ777 Game download page (supplied by the site owner, 2026-11-21). */
const DOWNLOAD_URL = "https://www.sq777.games";

export const versions: Version[] = [
  {
    version: "2.0",
    releasedAt: "2026-11-20",
    fileSize: "29 MB",
    minAndroid: "5.0",
    sha256: null,
    downloadUrl: DOWNLOAD_URL,
    // Changelog not provided yet; pages show a fallback message when empty.
    changes: [],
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
