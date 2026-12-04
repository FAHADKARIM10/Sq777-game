import { Suit } from "@/components/ui/Icon";

/**
 * Decorative hero background: masked grid, two slow-drifting glows and
 * (optionally) oversized card suits. Parent must be `relative isolate`.
 * Gradients only, no images or blur filters, so it is cheap to paint.
 */
export function Backdrop({ suits = false }: { suits?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="hero-grid absolute inset-0" />
      <div className="hero-glow hero-glow-violet" />
      <div className="hero-glow hero-glow-gold" />
      {suits ? (
        <>
          <Suit name="spade" size={260} className="absolute -left-16 top-24 hidden -rotate-12 text-white/[0.018] lg:block" />
          <Suit name="diamond" size={180} className="absolute -right-10 bottom-10 hidden rotate-12 text-gold-400/[0.035] lg:block" />
        </>
      ) : null}
      <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-gold-400/35 to-transparent" />
    </div>
  );
}
