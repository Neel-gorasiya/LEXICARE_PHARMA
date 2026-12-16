import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Quality page became Certification; keep old links working.
  async redirects() {
    return [{ source: "/quality", destination: "/certification", permanent: true }];
  },
  // The admin portal is never indexed or framed.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "same-origin" },
        ],
      },
    ];
  },
  // Product photographs are uploaded through admin Server Actions; Vercel caps a request at 4.5 MB.
  experimental: { serverActions: { bodySizeLimit: "4.5mb" } },
  // Pictures never change at the same address (uploads get a new /media id), so optimised copies are kept for 31 days.
  images: { minimumCacheTTL: 2678400 },
  turbopack: {
    // A parent folder also holds a lockfile, so the root is named here.
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
