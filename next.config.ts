import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel deployment optimizations
  compress: true,
  poweredByHeader: false,

  // TODO: Add your domain to images.domains when you have one
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;
