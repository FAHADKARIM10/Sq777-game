import type { Metadata } from "next";
import Link from "next/link";
import { DownloadButton } from "@/components/DownloadButton";
import { Backdrop } from "@/components/ui/Backdrop";
import { BrandMark } from "@/components/ui/BrandMark";
import { mainNav } from "@/lib/routes";
import { site } from "@/lib/site.config";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="relative isolate overflow-hidden">
      <Backdrop suits />
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:py-28">
        <BrandMark idPrefix="nf" className="anim-float mx-auto size-20" />
        <p className="eyebrow mt-8 justify-center">Error 404</p>
        <h1 className="mt-4 font-display text-[clamp(2.2rem,1.5rem+3vw,3.4rem)] font-bold tracking-[-0.03em]">
          Page <span className="text-gold">not found</span>
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          The page you are looking for does not exist or has moved. These links should help:
        </p>
        <div className="mt-10 flex justify-center">
          <DownloadButton>Download {site.name} APK</DownloadButton>
        </div>
        <nav aria-label="Helpful links" className="mt-10">
          <ul className="flex flex-wrap justify-center gap-2.5">
            <li>
              <Link href="/" className="btn btn-ghost btn-sm">
                Home
              </Link>
            </li>
            {mainNav
              .filter((r) => r.path !== "/download")
              .map((r) => (
                <li key={r.path}>
                  <Link href={r.path} className="btn btn-ghost btn-sm">
                    {r.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
