import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@billiq/ui', '@billiq/ai', '@billiq/database'],
  serverExternalPackages: ['@prisma/client'],
  images: {
    domains: ['images.unsplash.com', 'randomuser.me'],
  },
  experimental: {
    // typedRoutes: true,
    optimizePackageImports: ['@prisma/client'],
  },
};

export default nextConfig;
