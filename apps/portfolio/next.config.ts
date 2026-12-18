import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enabled by the Next.js 16 scaffold. The portfolio is static, so these
  // flags stay on without request-time data.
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
