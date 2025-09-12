import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

const server = {
  BETTER_AUTH_SECRET: z.string().min(1),
  BETTER_AUTH_URL: z.string().min(1).url(),
  GOOGLE_CLIENT_ID: z.string().min(1),
  GOOGLE_CLIENT_SECRET: z.string().min(1),
  GITHUB_CLIENT_ID: z.string().min(1),
  GITHUB_CLIENT_SECRET: z.string().min(1),
  RESEND_API_KEY: z.string().min(1),
  EMAIL_FROM: z.string().min(1),
  SUPPORT_EMAIL: z.email().default("support@billiq.ai"),
  CLOUDFLARE_CAPTCHA_SECRET: z.string().min(1),
  ARCJET_KEY: z.string().min(1),
  RESEND_EMAIL_VERIFIED: z.boolean().default(false),
  RESEND_CLIENT_EMAIL: z.email(),
  JWT_SECRET: z.string().min(1),
  JWT_EXPIRES_IN: z.string().default("2min"),
  EMAIL_API_TOKEN: z.string().optional(),
  USE_EMAIL_API: z.coerce.boolean().default(false),
} as const;

const client = {
  NEXT_PUBLIC_WEB_URL: z.url().min(1),
  NEXT_PUBLIC_NODE_ENV: z.enum(["development", "production", "test"]),
  NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: z.string().min(1),
  NEXT_PUBLIC_API_URL: z.url(),
  // NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY: z.string().min(1),
} as const;

export const env = createEnv({
  client,
  server,
  runtimeEnv: {
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    NEXT_PUBLIC_WEB_URL: process.env.NEXT_PUBLIC_WEB_URL,
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    GITHUB_CLIENT_ID: process.env.GITHUB_CLIENT_ID,
    GITHUB_CLIENT_SECRET: process.env.GITHUB_CLIENT_SECRET,
    NEXT_PUBLIC_NODE_ENV: process.env.NEXT_PUBLIC_NODE_ENV
      ? process.env.NEXT_PUBLIC_NODE_ENV
      : "development",
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    EMAIL_FROM: process.env.EMAIL_FROM,
    SUPPORT_EMAIL: process.env.SUPPORT_EMAIL,
    CLOUDFLARE_CAPTCHA_SECRET: process.env.CLOUDFLARE_CAPTCHA_SECRET,
    // NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_CLOUDFLARE_CAPTCHA_SITE_KEY,
    ARCJET_KEY: process.env.ARCJET_KEY,
    RESEND_CLIENT_EMAIL: process.env.RESEND_CLIENT_EMAIL,
    RESEND_EMAIL_VERIFIED: process.env.RESEND_EMAIL_VERIFIED === "true",
    // JWT Configuration
    JWT_SECRET: process.env.JWT_SECRET,
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
    EMAIL_API_TOKEN: process.env.EMAIL_API_TOKEN,
    USE_EMAIL_API: process.env.USE_EMAIL_API === "true",
  },
});
