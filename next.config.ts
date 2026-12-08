import type { NextConfig } from "next";

// STATIC_EXPORT=1 produces a plain static site in /out (useful for previews).
// Vercel does not need it: leave it unset there.
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // Credly badge artwork
    remotePatterns: [{ protocol: "https", hostname: "images.credly.com" }],
    ...(isStaticExport ? { unoptimized: true } : {}),
  },
  ...(isStaticExport ? { output: "export" as const } : {}),
};

export default nextConfig;
