import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@billiq/ui', '@billiq/ai', '@billiq/database'],
};

export default nextConfig;
