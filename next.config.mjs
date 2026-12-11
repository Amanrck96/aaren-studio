import path from "path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: path.resolve("."),
  },
  outputFileTracingExcludes: {
    "/**": [
      "./public/**/*",
      "public/**/*",
      "./data/backups/**/*",
      "data/backups/**/*",
      "./data/recovered_firebase_store.json",
      "data/recovered_firebase_store.json",
      "./node_modules/@prisma/engines/**/*",
      "node_modules/@prisma/engines/**/*",
      "./node_modules/prisma/build/**/*",
      "node_modules/prisma/build/**/*",
      "./node_modules/typescript/**/*",
      "node_modules/typescript/**/*",
      "./node_modules/@img/**/*",
      "node_modules/@img/**/*",
      "./node_modules/.prisma/client/*windows*",
      "node_modules/.prisma/client/*windows*",
      "./node_modules/.prisma/client/*musl*",
      "node_modules/.prisma/client/*musl*",
      "./node_modules/.prisma/client/*debian*",
      "node_modules/.prisma/client/*debian*",
      "./node_modules/.prisma/client/*.tmp*",
      "node_modules/.prisma/client/*.tmp*",
      "./node_modules/@prisma/client/runtime/*cockroachdb*",
      "node_modules/@prisma/client/runtime/*cockroachdb*",
      "./node_modules/@prisma/client/runtime/*mysql*",
      "node_modules/@prisma/client/runtime/*mysql*",
      "./node_modules/@prisma/client/runtime/*sqlserver*",
      "node_modules/@prisma/client/runtime/*sqlserver*",
      "./node_modules/@prisma/client/runtime/*sqlite*",
      "node_modules/@prisma/client/runtime/*sqlite*",
    ],
  },
  images: {
    unoptimized: true,
    minimumCacheTTL: 31536000, // 1 year Vercel CDN cache for images
    formats: ["image/avif", "image/webp"], // Compresses image bandwidth by 70%
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "www.aarenintpro.com",
      },
      {
        protocol: "https",
        hostname: "aarenintpro.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "drive.google.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "cdn0030.qrcodechimp.com",
      },
      {
        protocol: "https",
        hostname: "cdn0070.qrcodechimp.com",
      },
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
      },
      {
        protocol: "https",
        hostname: "*.myshopify.com",
      },
      {
        protocol: "https",
        hostname: "snvpvj-51.myshopify.com",
      },
      {
        protocol: "https",
        hostname: "aarenintpro.myshopify.com",
      },
    ],
  },
  async headers() {
    return [
      // Dynamic API routes (no-store to ensure live admin edits)
      {
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, no-cache, must-revalidate, proxy-revalidate" },
          { key: "Pragma", value: "no-cache" },
          { key: "Expires", value: "0" },
        ],
      },
      // Aggressive Vercel Edge CDN Caching for heavy static PDFs & Catalogues (1 Year Immutable Cache)
      {
        source: "/catalogues/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/catalogs/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      // Aggressive Vercel Edge CDN Caching for Brand & Category Images
      {
        source: "/brands/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/categories/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/pdf_pages/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/brand_logos/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/brand_logos_pdf/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;

import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
