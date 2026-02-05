import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/hydrosix',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
