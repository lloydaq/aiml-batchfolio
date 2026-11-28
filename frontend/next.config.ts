import type { NextConfig } from "next";

// The public demo is exported as static files and served from /<repository> on GitHub Pages.
const demo: NextConfig =
  process.env.NEXT_PUBLIC_DEMO === "1"
    ? { output: "export", trailingSlash: true, basePath: process.env.NEXT_PUBLIC_BASE_PATH || "" }
    : {};

const nextConfig: NextConfig = {
  ...demo,
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
