import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    minimumCacheTTL: 0,
  },

  // Proxy /api/backend/* → https://pujavadhi-backend.onrender.com/*
  // This avoids CORS because the request goes server→server, not browser→backend
  async rewrites() {
    return [
      {
        source: "/api/backend/:path*",
        destination: "https://pujavadhi-backend.onrender.com/:path*",
      },
    ];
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
