import type { NextConfig } from "next";

// On GitHub Pages the site is served from a sub-path (/<repo>), set via the
// PAGES_BASE_PATH env in CI. Empty locally (served at root).
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
