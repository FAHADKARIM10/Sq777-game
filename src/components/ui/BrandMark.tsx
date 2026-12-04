/**
 * Brand emblem: an original gold casino chip with a "7" centre.
 * Pure inline SVG (no image request). `idPrefix` keeps gradient ids unique
 * when several marks render on one page (header, hero, footer).
 */
const NOTCHES = [0, 45, 90, 135, 180, 225, 270, 315];

export function BrandMark({ idPrefix, className }: { idPrefix: string; className?: string }) {
  const gold = `${idPrefix}-gold`;
  const core = `${idPrefix}-core`;
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 64 64" className={className}>
      <defs>
        <linearGradient id={gold} x1="10" y1="4" x2="54" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff3cc" />
          <stop offset="0.35" stopColor="#f3c75f" />
          <stop offset="0.7" stopColor="#d99c2f" />
          <stop offset="1" stopColor="#8f5d12" />
        </linearGradient>
        <radialGradient id={core} cx="32" cy="24" r="28" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2d2446" />
          <stop offset="1" stopColor="#0e0c16" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="31" fill={`url(#${gold})`} />
      {NOTCHES.map((a) => (
        <rect key={a} x="28.5" y="1" width="7" height="8.5" rx="1.6" fill="#0e0c16" transform={`rotate(${a} 32 32)`} />
      ))}
      <circle cx="32" cy="32" r="22.5" fill={`url(#${core})`} />
      <circle cx="32" cy="32" r="22.5" fill="none" stroke={`url(#${gold})`} strokeWidth="1.6" />
      <circle cx="32" cy="32" r="18.5" fill="none" stroke={`url(#${gold})`} strokeWidth="0.8" strokeDasharray="1.6 2.6" opacity="0.75" />
      <text
        x="32"
        y="33.5"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="22"
        fontWeight="800"
        fill={`url(#${gold})`}
        style={{ fontFamily: "var(--font-display)" }}
      >
        7
      </text>
    </svg>
  );
}
