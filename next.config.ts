import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export keeps Cloudflare Pages simple once the repo is public.
  output: "export",
  images: {
    unoptimized: true,
  },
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
