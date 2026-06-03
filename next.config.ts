import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Keep server components the default. API routes go under src/app/api/ when added.
};

export default nextConfig;
