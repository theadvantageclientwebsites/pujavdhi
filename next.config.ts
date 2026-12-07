import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  partialPrefetching: true,
  cacheComponents: true,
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

};

export default nextConfig;
