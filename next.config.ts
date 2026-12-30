import type { NextConfig } from "next";

const securityHeaders = [
  // Add "; includeSubDomains; preload" only once every subdomain (mail, crm…) serves HTTPS.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // The brand film and logos never change in place: rename the file to bust the cache.
      {
        source: "/video/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    // One canonical host: send the bare domain to www.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "itbizone.com" }],
        destination: "https://www.itbizone.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
