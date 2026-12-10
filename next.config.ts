import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: one landing page, hostable anywhere (Vercel, Netlify, any static host).
  output: "export",
  // GitHub Pages serves the site under /pc-eletrica; the workflow sets this, local dev stays at /.
  basePath: process.env.PAGES_BASE_PATH,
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
