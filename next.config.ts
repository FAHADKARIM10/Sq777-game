import type { NextConfig } from "next";

const IMMUTABLE = "public, max-age=31536000, immutable";

const nextConfig: NextConfig = {
  // Classic static/ISR model: `export const revalidate` stays valid for /updates.
  cacheComponents: false,
  partialPrefetching: false,

  trailingSlash: false,
  poweredByHeader: false,
  reactStrictMode: true,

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
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: IMMUTABLE }] },
      { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: IMMUTABLE }] },
      // /_next/static/* is already served immutable by Next.js (content-hashed).
      // Files in /images and /fonts must be renamed (e.g. hero-v2.webp) when changed.
    ];
  },
};

export default nextConfig;
