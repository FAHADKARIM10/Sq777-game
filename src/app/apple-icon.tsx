import { renderIcon } from "@/lib/og";

// Generated until a real logo exists; replace with src/app/apple-icon.png then.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  // iOS applies its own rounded mask, so render full-bleed.
  return renderIcon(180, { maskable: true });
}
