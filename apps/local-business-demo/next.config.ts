import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Same Next.js 16 static-shell flags as the other app. Appointment state
  // lives in the browser, so this page does not read request-time data.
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
