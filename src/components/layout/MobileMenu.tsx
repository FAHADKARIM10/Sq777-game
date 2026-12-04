"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Native <details> disclosure: links are server-rendered children, the menu
 * is keyboard operable without JS. This wrapper only closes it after a
 * client-side navigation, on Escape, or on a tap outside the panel.
 *
 * The <details> is deliberately not `relative`: the panel and backdrop are
 * positioned against the sticky <header>, so they span the full width.
 */
export function MobileMenu({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && el.open) {
        el.open = false;
        el.querySelector("summary")?.focus();
      }
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, []);

  const close = () => {
    if (ref.current) ref.current.open = false;
  };

  return (
    <details ref={ref} className="group md:hidden">
      <summary
        aria-label="Menu"
        className="grid size-11 cursor-pointer list-none place-items-center rounded-xl border border-border-strong bg-white/[0.03] text-foreground transition-colors hover:border-gold-400/50 group-open:border-gold-400/60 group-open:bg-gold-400/10 group-open:text-gold-200 [&::-webkit-details-marker]:hidden"
      >
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path className="group-open:hidden" d="M4 7h16M4 12h16M4 17h10" />
          <path className="hidden group-open:block" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </summary>
      {/* Tap-outside area; purely a mouse/touch convenience (Escape and the toggle cover keyboard users). */}
      <div aria-hidden="true" onClick={close} className="menu-backdrop absolute inset-x-0 top-full h-dvh bg-black/60" />
      <div className="menu-panel absolute inset-x-0 top-full border-b border-border bg-surface px-4 pb-6 pt-3 shadow-2xl shadow-black/60">
        {children}
      </div>
    </details>
  );
}
