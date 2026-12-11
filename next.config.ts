import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `next build` writes plain HTML/CSS/JS + images to out/.
  // On Vercel that means no serverless functions and no request-time rendering, only CDN-served files.
  // (cacheComponents / partialPrefetching are not supported with a static export, so they are off.)
  output: "export",
  images: {
    // Photos are pre-sized WebP files (scripts/import-photos.mjs); this loader just picks the right width,
    // so Vercel Image Optimization is never used.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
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
