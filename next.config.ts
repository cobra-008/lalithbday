import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow all local-network devices during development (HMR cross-origin)
  allowedDevOrigins: ["*", "10.185.216.72"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
