import { env } from "@/env";
import type {
  BotOptions,
  EmailOptions,
  ProtectSignupOptions,
  SlidingWindowRateLimitOptions,
} from "@arcjet/next";
import arcjet, { shield } from "@arcjet/next";

export const arcjetInstance = arcjet({
  key: env.ARCJET_KEY,
  characteristics: ["userId"],
  rules: [
    shield({
      mode: "LIVE", // will block requests. Use "DRY_RUN" to log only
    }),
  ],
});
export const emailOptions = {
  mode: "LIVE",
  block: ["DISPOSABLE", "INVALID", "NO_MX_RECORDS", "FREE"],
} satisfies EmailOptions;

export const botOptions = {
  mode: "LIVE",
  // https://arcjet.com/bot-list
  allow: ["CURL"], // prevents bots from submitting the form
} satisfies BotOptions;

export const rateLimitOptions = {
  mode: "LIVE",
  interval: "1m", // counts requests over a 2 minute sliding window
  max: 50, // allows 50 submissions within the window
} satisfies SlidingWindowRateLimitOptions<[]>;

export const signupOptions = {
  email: emailOptions,
  // uses a sliding window rate limit
  bots: botOptions,
  // It would be unusual for a form to be submitted more than 5 times in 10
  // minutes from the same IP address
  rateLimit: rateLimitOptions,
} satisfies ProtectSignupOptions<[]>;
