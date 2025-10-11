import { type BetterAuthOptions, betterAuth } from "better-auth";
import { authOptions } from "./auth-options";

export const CookiesExpiresIn = 60 * 60 * 24 * 30; // 30 days

const authConfig: BetterAuthOptions = {
  ...authOptions,
  user: {
    additionalFields: {
      termsAccepted: {
        type: "boolean",
        required: false,
        input: true,
        defaultValue: false,
      },
    },
  },
  appName: "Billiq",
  account: {
    accountLinking: {
      enabled: true,
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user, ctx) => {
          const termsAccepted = ctx!.body?.termsAccepted ?? false;
          return {
            data: {
              ...user,
              termsAccepted,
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
};

export const auth = betterAuth(authConfig);

export type AuthUser = typeof auth.$Infer.Session.user;
export type AuthSession = typeof auth.$Infer.Session;
