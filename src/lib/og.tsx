import { ImageResponse } from "next/og";
import { publisher, site } from "@/lib/site.config";
import { OG_SIZE } from "@/lib/seo";

/**
 * Shared ImageResponse renderers. Uses ImageResponse's built-in font only
 * (no network font fetch), so builds are deterministic and edge-safe.
 * Satori supports flexbox only: every multi-child <div> needs display:flex.
 */

const BG = `linear-gradient(135deg, ${site.backgroundColor} 0%, #1b1240 100%)`;
const ACCENT = "#f5b301";
const FG = "#f4f6fb";
const MUTED = "#b9c0d4";

/** Monogram used by icons: first two letters of the game name. */
const MONOGRAM = site.name.slice(0, 2).toUpperCase();

export type OgInput = {
  title: string;
  /** Small label above the title, e.g. "Guide" or "Download". */
  eyebrow?: string;
  subtitle?: string;
};

export function renderOgImage({ title, eyebrow, subtitle }: OgInput): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: BG,
          color: FG,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: ACCENT,
              color: site.backgroundColor,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            {MONOGRAM}
          </div>
          <div style={{ display: "flex", fontSize: 32, fontWeight: 700 }}>{site.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {eyebrow ? (
            <div style={{ display: "flex", fontSize: 28, color: ACCENT, textTransform: "uppercase", letterSpacing: 3 }}>
              {eyebrow}
            </div>
          ) : null}
          <div style={{ display: "flex", fontSize: title.length > 48 ? 60 : 76, fontWeight: 700, lineHeight: 1.1 }}>
            {title}
          </div>
          {subtitle ? (
            <div style={{ display: "flex", fontSize: 30, color: MUTED, lineHeight: 1.35 }}>{subtitle}</div>
          ) : null}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: MUTED }}>
          <div style={{ display: "flex" }}>{publisher.name}</div>
          <div style={{ display: "flex" }}>Independent guide · {site.minAge}+ only</div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}

/**
 * Square app icon. `maskable` = full-bleed background with the glyph inside
 * the central 80% safe zone (Android adaptive icon crop).
 */
export function renderIcon(size: number, { maskable = false } = {}): ImageResponse {
  const radius = maskable ? 0 : Math.round(size * 0.22);
  const fontSize = Math.round(size * (maskable ? 0.36 : 0.46));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: ACCENT,
          borderRadius: radius,
          color: site.backgroundColor,
          fontSize,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        {MONOGRAM}
      </div>
    ),
    { width: size, height: size },
  );
}
