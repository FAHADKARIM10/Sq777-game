import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

type Props = {
  href?: string;
  children?: ReactNode;
  /** Secondary line under the label, e.g. version and size. */
  note?: string;
  /** External file URL (APK host): plain <a> with safe rel. */
  external?: boolean;
  className?: string;
};

/** Primary call to action: metallic gold button with icon well. Server component, zero JS. */
export function DownloadButton({ href = "/download", children = "Download APK", note, external = false, className = "" }: Props) {
  const cls = `btn btn-gold btn-lg ${className}`;
  const inner = (
    <>
      <span className="relative z-2 grid size-11 shrink-0 place-items-center rounded-[0.8rem] bg-[#1a1204]/12 shadow-[inset_0_0_0_1px_rgb(26_18_4/0.14)]">
        <Icon name="download" size={20} strokeWidth={2.2} className="btn-nudge" />
      </span>
      <span className="relative z-2 flex flex-col items-start text-left leading-tight">
        <span>{children}</span>
        {note ? <span className="mt-0.5 text-xs font-semibold opacity-75">{note}</span> : null}
      </span>
      {external ? <Icon name="external" size={16} className="relative z-2 ml-1 opacity-70" /> : null}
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
