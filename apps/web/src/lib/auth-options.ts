import { env } from "@/env";
import { db } from "@billiq/database";
import type { BetterAuthOptions } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { bearer, captcha, haveIBeenPwned, jwt, magicLink, openAPI } from "better-auth/plugins";
import {
  sendForgotPasswordMagicLinkEmail,
  sendMagicLinkEmail,
  sendVerificationEmail,
} from "./email/send-email";
import { getRedisClient } from "./redis";

export const authOptions = {
  database: prismaAdapter(db, {
    provider: "postgresql",
  }),
  session: {
    expiresIn: 60 * 60 * 24 * 3, //3 days
    cookieCache: {
      enabled: true,
      maxAge: 60 * 0.3, //30 seconds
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
        console.log("🚀 ~ user.email:", user.email);

        await sendForgotPasswordMagicLinkEmail({
          to: env.RESEND_EMAIL_VERIFIED ? user.email : env.SUPPORT_EMAIL,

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
    expiresIn: 1800, // 30 minutes
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    onEmailVerification: async (data) => {
      console.log("onEmailVerification", data);
    },
    async sendVerificationEmail(data) {
      try {
        const { error } = await sendVerificationEmail({
          to: env.RESEND_EMAIL_VERIFIED ? data.user.email : env.RESEND_CLIENT_EMAIL,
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

  // This is for the redis session storage
  secondaryStorage: {
    async get(key) {
      let redisClient = await getRedisClient();
      if (!redisClient) {
        redisClient = await getRedisClient();
      }
      const value = await redisClient.get(key);
      return value ? value : null;
    },
    async set(key, value, ttl) {
      let redisClient = await getRedisClient();
      if (!redisClient) {
        redisClient = await getRedisClient();
      }
      if (ttl) {
        await redisClient.set(key, value, "EX", ttl);
      } else {
        await redisClient.set(key, value);
      }
    },
    async delete(key) {
      let redisClient = await getRedisClient();
      if (!redisClient) {
        redisClient = await getRedisClient();
      }
      await redisClient.del(key);
    },
  },
  rateLimit: {
    enabled: true,
    customRules: {
      "/sign-in/email": {
        window: 30,
        max: 10,
      },
      "/sign-in/email/verify": {
        window: 30,
        max: 10,
      },
      "/sign-in/magic-link": {
        window: 30,
        max: 10,
      },
      "/sign-up": {
        window: 30,
        max: 10,
      },
      "/reset-password": {
        window: 30,
        max: 10,
      },
    },
    storage: "secondary-storage",
  },
  plugins: [
    nextCookies(),
    bearer(),
    jwt({
      jwt: {
        expirationTime: env.JWT_EXPIRES_IN,
        issuer: "billiq-ai",
        audience: "billiq-services",
        definePayload: async ({ user, session }) => {
          return {
            userId: user.id,
            email: user.email,
            name: user.name,
            termsAccepted: session.termsAccepted,
            permissions: user.permissions || [],
            role: user.role || "user",
          };
        },
        getSubject: ({ user }) => user.id,
      },
      jwks: {
        keyPairConfig: {
          alg: "EdDSA",
          crv: "Ed25519",
        },
        disablePrivateKeyEncryption: true,
      },
    }),
    captcha({
      provider: "cloudflare-turnstile",
      secretKey: env.CLOUDFLARE_CAPTCHA_SECRET,
      endpoints: [
        "/sign-in/email",
        "/sign-in/social",
        "/sign-up",
        "/sign-in/email/verify",
        "/reset-password",
        "/forgot-password",
      ],
    }),
    openAPI({
      disableDefaultReference: false,
    }),
    haveIBeenPwned(),
    magicLink({
      sendMagicLink: async ({ email, token }) => {
        try {
          const firstName = email.includes("@") ? email.split("@")[0] : "User";

          await sendMagicLinkEmail({
            to: email,
            subject: "Sign in to BilliqAI",
            firstName: firstName || "User",
            token,
            url: `${env.NEXT_PUBLIC_WEB_URL}/auth/sign-in/magic-link?token=${token}`,
          });
        } catch (error) {
          console.error("Error sending magic link email:", error);
          throw new Error("Failed to send magic link email");
        }
      },
      disableSignUp: true,
      expiresIn: 60 * 5, // 5 minutes
      rateLimit: {
        window: 30,
        max: 5,
      },
    }),
  ],
} as BetterAuthOptions;
