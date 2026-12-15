import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  // Alamat www dialihkan ke alamat utama agar SEO dan data LocalStorage pengguna tidak terpecah.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.yukdzikir.my.id" }],
        destination: "https://yukdzikir.my.id/:path*",
        permanent: true,
      },
    ];
  },
  // Service worker harus selalu diambil versi terbaru dari server.
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
        ],
      },
    ];
  },
};

export default nextConfig;
