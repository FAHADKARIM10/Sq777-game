import type { ReactNode } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import { Suit } from "@/components/ui/Icon";

/** Gold-bordered call-to-action panel with the chip emblem. */
export function CtaPanel({
  title,
  children,
  actions,
  idPrefix = "cta",
  className = "",
}: {
  title: ReactNode;
  children?: ReactNode;
  actions: ReactNode;
  idPrefix?: string;
  className?: string;
}) {
  return (
    <aside className={`card-gold reveal not-prose relative isolate overflow-hidden rounded-[1.75rem] p-6 sm:p-8 ${className}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(238_188_79/0.18),transparent)]" />
        <div className="absolute -bottom-32 -left-20 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(139_108_255/0.16),transparent)]" />
        <Suit name="spade" size={160} className="absolute -bottom-10 right-6 rotate-12 text-white/[0.025]" />
      </div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        <BrandMark idPrefix={idPrefix} className="anim-float size-16 shrink-0 sm:mt-1" />
        <div className="min-w-0 flex-1">
          <p className="font-display text-lg font-semibold tracking-tight sm:text-xl">{title}</p>
          {children ? <div className="mt-2 text-[0.975rem] leading-relaxed text-muted">{children}</div> : null}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">{actions}</div>
    </aside>
  );
}
