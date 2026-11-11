import type { NextConfig } from "next";

const IMMUTABLE = "public, max-age=31536000, immutable";

const nextConfig: NextConfig = {
  // Classic static/ISR model: `export const revalidate` stays valid for /updates.
  cacheComponents: false,
  partialPrefetching: false,

  trailingSlash: false,
  poweredByHeader: false,
  reactStrictMode: true,

  // experimental.inlineCss was A/B tested (3 Lighthouse runs each): no
  // measurable gain, but it doubled HTML size (CSS duplicated in the RSC
  // payload). The ~7 KB stylesheet stays external and cacheable.

  images: {
    formats: ["image/avif", "image/webp"],
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // No includeSubDomains/preload: those are domain-wide, hard-to-undo decisions.
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
        ],
      },
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: IMMUTABLE }] },
      { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: IMMUTABLE }] },
      // /_next/static/* is already served immutable by Next.js (content-hashed).
      // Files in /images and /fonts must be renamed (e.g. hero-v2.webp) when changed.
    ];
  },
};

export default nextConfig;
