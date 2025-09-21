import path from "node:path";
// @ts-ignore
import { PrismaPlugin } from "@prisma/nextjs-monorepo-workaround-plugin";
import type { NextConfig } from "next";
const prismaPlugin = new PrismaPlugin();

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname, "../../"),
  reactStrictMode: true,
  transpilePackages: ["@billiq/ui", "@billiq/ai", "@billiq/database"],
  images: {
    domains: ["images.unsplash.com", "randomuser.me", "via.placeholder.com"],
    formats: ["image/webp", "image/avif"],
  },
  experimental: {
    typedRoutes: true,
  },
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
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
  // Redirects for SEO
  async redirects() {
    return [
      {
        source: "/signup",
        destination: "/auth/sign-up",
        permanent: true,
      },
      {
        source: "/signin",
        destination: "/auth/sign-in",
        permanent: true,
      },
      {
        source: "/login",
        destination: "/auth/sign-in",
        permanent: true,
      },
      {
        source: "/((?!api/).*)/",
        destination: "/$1",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [];
  },
  webpack: (config, { isServer }) => {
    if (isServer) config.plugins.push(prismaPlugin);

    if (!isServer) {
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: "all",
          cacheGroups: {
            default: {
              minChunks: 2,
              priority: -20,
              reuseExistingChunk: true,
            },
            vendor: {
              test: /[\/\\]node_modules[\/\\]/,
              name: "vendors",
              priority: -10,
              chunks: "all",
            },
          },
        },
      };
    }

    return config;
  },
};

export default nextConfig;
