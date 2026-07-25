import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {},
  // Optional turbopack config
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
