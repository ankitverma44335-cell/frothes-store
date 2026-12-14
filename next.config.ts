import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Keep the local storefront preview separate if an old .next dev lock is stuck.
  distDir: process.env.FROSTORA_PREVIEW === "1" ? ".next-local-preview" : ".next",
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
