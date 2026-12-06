import type { NextConfig } from "next";

// Fully static export: every route is pre-rendered to HTML at build time.
// Vercel detects Next.js and serves the `out/` directory with zero config.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
