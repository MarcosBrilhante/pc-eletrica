import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: one landing page, hostable anywhere (Vercel, Netlify, any static host).
  output: "export",
  images: { unoptimized: true },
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
