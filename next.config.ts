import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Ikutkan folder db (SQLite) ke dalam bundle serverless saat deploy.
  outputFileTracingIncludes: {
    "/api/**": ["./db/**"],
  },
};

export default nextConfig;
