import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["172.30.224.1"],
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
};

export default nextConfig;
