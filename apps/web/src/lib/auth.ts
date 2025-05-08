import { env } from "@/env";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import type { BetterAuthOptions } from "better-auth/types";

import { db } from "@billiq/database";
import { betterAuth } from "better-auth";
import { sendForgotPasswordMagicLinkEmail, sendVerificationEmail } from "./email/send-email";

export const CookiesExpiresIn = 60 * 60 * 24 * 30; // 30 days
const options = {
  database: prismaAdapter(db, {
    provider: "postgresql",
  }),
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },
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
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
    requireEmailVerification: true,
    maxPasswordLength: 50,
    minPasswordLength: 4,
    sendResetPassword: async ({ user, token }) => {
      try {
        await sendForgotPasswordMagicLinkEmail({
          to: "arunprajapati9825@gmail.com",
          subject: "Reset Password",
          firstName: user.name,
          token,
          url: `${env.NEXT_PUBLIC_WEB_URL}/auth/reset-password?token=${token}`,
        });
      } catch (error) {
        console.error("Error sending reset password email:", error);
        throw new Error("Failed to send email");
      }
    },
    resetPasswordTokenExpiresIn: 3600, // 1 hour
  },
  emailVerification: {
    expiresIn: 3600, // 1 hour
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    onEmailVerification: async (data) => {
      console.log("onEmailVerification", data);
    },
    async sendVerificationEmail(data) {
      try {
        const { error } = await sendVerificationEmail({
          to: "arunprajapati9825@gmail.com",
          subject: "Verify Email",
          firstName: data.user.name,
          token: data.token,
          url: `${env.NEXT_PUBLIC_WEB_URL}/auth/verify-email?token=${data.token}`,
        });
        if (error) {
          throw new Error(error?.message || "Failed to send email");
        }
      } catch (error) {
        console.error("Error sending verification email:", error);
        throw new Error("Failed to send email");
      }
    },
  },
  socialProviders: {
    github: {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
    },
    google: {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
    },
  },
  plugins: [nextCookies()],
} satisfies BetterAuthOptions;

export const auth = betterAuth({
  ...options,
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
  plugins: [...(options.plugins ?? [])],
} satisfies BetterAuthOptions);

export type AuthUser = typeof auth.$Infer.Session.user;
export type AuthSession = typeof auth.$Infer.Session;
