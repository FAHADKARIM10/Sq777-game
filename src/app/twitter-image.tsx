import { renderOgImage } from "@/lib/og";
import { site } from "@/lib/site.config";

export const alt = `${site.name} APK download and guide`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ title: `${site.name} APK for Android`, subtitle: site.tagline });
}
