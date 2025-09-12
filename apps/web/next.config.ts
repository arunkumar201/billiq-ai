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
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Credentials", value: "true" },
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET,DELETE,PATCH,POST,PUT",
          },
          {
            key: "Access-Control-Allow-Headers",
            value:
              "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
