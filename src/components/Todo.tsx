import type { ReactNode } from "react";

/**
 * Visible placeholder for an unverified factual claim.
 * Find every one with: grep -rn "<Todo" src
 * Replace each with verified text before launch.
 */
export function Todo({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded bg-accent/15 px-1 font-medium text-accent">
      {"{{TODO: verify"} — {children}
      {"}}"}
    </mark>
  );
}
