import type { BetterAuthOptions } from "better-auth/types";

import { betterAuth } from "better-auth";
import { authOptions } from "./auth-options";

export const CookiesExpiresIn = 60 * 60 * 24 * 30; // 30 days

export const auth = betterAuth({
  ...authOptions,
  appName: "Billiq",
  session: {
    additionalFields: {
      termsAccepted: {
        type: "boolean",
        required: true,
        input: true,
        defaultValue: false,
      },
    },
  },
  account: {
    accountLinking: {
      enabled: true,
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user, ctx) => {
          console.log("before", user, ctx);
          return {
            data: {
              ...user,
            },
          };
        },
        after: async (user) => {
          console.log("after", user);
        },
      },
    },
  },

  advanced: {
    database: {
      generateId: false,
    },
    cookiePrefix: "billiq_secure",
    cookies: {
      session: {
        attributes: {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "Lax",
          maxAge: CookiesExpiresIn,
        },
      },
    },
    defaultCookieAttributes: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Lax",
      maxAge: CookiesExpiresIn,
    },
  },
  plugins: [...(authOptions.plugins ?? [])],
} satisfies BetterAuthOptions);

export type AuthUser = typeof auth.$Infer.Session.user;
export type AuthSession = typeof auth.$Infer.Session;
