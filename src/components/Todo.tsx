import type { ReactNode } from "react";

/**
 * Visible placeholder for an unverified factual claim.
 * Find every one with: grep -rn "<Todo" src
 * Replace each with verified text before launch.
 */
export function Todo({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded-md bg-gold-400/15 px-1.5 py-0.5 font-medium text-gold-200 shadow-[inset_0_0_0_1px_rgb(238_188_79/0.35)]">
      {"{{TODO: verify"} — {children}
      {"}}"}
    </mark>
  );
}
