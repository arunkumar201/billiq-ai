import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@billiq/ui', '@billiq/ai', '@billiq/database'],
  images: {
    domains: ['images.unsplash.com', 'randomuser.me'],
  },
  experimental: {
    // typedRoutes: true,
  },
  outputFileTracingExcludes: {
    '/': ['node_modules', 'dist', 'prisma'],
  },
  output: 'standalone',
};

export default nextConfig;
