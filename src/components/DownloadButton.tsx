import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href?: string;
  children?: ReactNode;
  /** Secondary line under the label, e.g. version and size. */
  note?: string;
  /** External file URL (APK host): plain <a> with safe rel. */
  external?: boolean;
  className?: string;
};

const DownloadIcon = () => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v12m0 0l-5-5m5 5l5-5M5 21h14" />
  </svg>
);

/** Primary call to action. Server component, zero JS. */
export function DownloadButton({ href = "/download", children = "Download APK", note, external = false, className = "" }: Props) {
  const cls = `inline-flex min-h-12 items-center gap-3 rounded-xl bg-accent px-6 py-3 text-lg font-bold text-on-accent shadow-lg shadow-accent/20 hover:bg-accent-hover ${className}`;
  const inner = (
    <>
      <DownloadIcon />
      <span className="flex flex-col leading-tight">
        <span>{children}</span>
        {note ? <span className="text-xs font-medium opacity-80">{note}</span> : null}
      </span>
    </>
  );
  return external ? (
    <a href={href} className={cls} rel="noopener noreferrer nofollow">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
