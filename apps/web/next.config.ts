// @ts-ignore
import { PrismaPlugin } from "@prisma/nextjs-monorepo-workaround-plugin";
import type { NextConfig } from "next";
const prismaPlugin = new PrismaPlugin();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@billiq/ui", "@billiq/ai", "@billiq/database"],
  images: {
    domains: ["images.unsplash.com", "randomuser.me"],
  },
  experimental: {
    // typedRoutes: true,
  },
  webpack: (config, { isServer }) => {
    if (isServer) config.plugins.push(prismaPlugin);
    return config;
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
