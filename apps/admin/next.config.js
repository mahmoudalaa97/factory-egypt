/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  transpilePackages: [
    "@factory-egypt/ui",
    "@factory-egypt/types",
    "@factory-egypt/utils",
  ],

  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "3001",
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname:
          process.env.NEXT_PUBLIC_API_URL?.replace(/^http?:\/\//, "") ||
          "localhost:3001",
        pathname: "/uploads/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },

  env: {
    NEXT_PUBLIC_API_URL:
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001",
    NEXT_PUBLIC_ADMIN_URL:
      process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3002",
  },
};

module.exports = nextConfig;
