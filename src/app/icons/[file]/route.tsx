import { notFound } from "next/navigation";
import { renderIcon } from "@/lib/og";

/** PWA manifest icons, prerendered at build time. */
const ICONS = {
  "icon-192.png": { size: 192, maskable: false },
  "icon-512.png": { size: 512, maskable: false },
  "maskable-192.png": { size: 192, maskable: true },
  "maskable-512.png": { size: 512, maskable: true },
} as const;

type IconFile = keyof typeof ICONS;

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(ICONS).map((file) => ({ file }));
}

export async function GET(_req: Request, ctx: RouteContext<"/icons/[file]">) {
  const { file } = await ctx.params;
  if (!(file in ICONS)) notFound();
  const { size, maskable } = ICONS[file as IconFile];
  return renderIcon(size, { maskable });
}
