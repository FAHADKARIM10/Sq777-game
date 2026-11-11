import type { Metadata } from "next";
import Link from "next/link";
import { DownloadButton } from "@/components/DownloadButton";
import { mainNav } from "@/lib/routes";
import { site } from "@/lib/site.config";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-accent">Error 404</p>
      <h1 className="mt-3 text-4xl font-extrabold">Page not found</h1>
      <p className="mt-4 text-lg text-muted">
        The page you are looking for does not exist or has moved. These links should help:
      </p>
      <div className="mt-8 flex justify-center">
        <DownloadButton>Download {site.name} APK</DownloadButton>
      </div>
      <nav aria-label="Helpful links" className="mt-10">
        <ul className="flex flex-wrap justify-center gap-3">
          <li>
            <Link href="/" className="inline-block rounded-lg border border-border px-4 py-2 hover:border-accent">
              Home
            </Link>
          </li>
          {mainNav
            .filter((r) => r.path !== "/download")
            .map((r) => (
              <li key={r.path}>
                <Link href={r.path} className="inline-block rounded-lg border border-border px-4 py-2 hover:border-accent">
                  {r.label}
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </div>
  );
}
