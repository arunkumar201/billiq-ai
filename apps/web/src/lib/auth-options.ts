import { env } from "@/env";
import { arcjetInstance, signupOptions } from "@/lib/arcjet";
import ip from "@arcjet/ip";
import { protectSignup } from "@arcjet/next";
import { db } from "@billiq/database";
import type { BetterAuthOptions } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { captcha, haveIBeenPwned, magicLink, openAPI } from "better-auth/plugins";
import {
  sendForgotPasswordMagicLinkEmail,
  sendMagicLinkEmail,
  sendVerificationEmail,
} from "./email/send-email";
import { getRedisClient } from "./redis";

export const emailValidationHook = {
  id: "arcjet-email-validation",
  name: "arcjet-email-validation",
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  async beforeSignUp({ user, request }: { user: any; request: any }) {
    if (!user.email) {
      throw new Error("Email is required");
    }

    // Get IP address for Arcjet
    const ipAddress = ip(request) || "127.0.0.1";

    const decision = await arcjetInstance
      .withRule(protectSignup(signupOptions))
      .protect(request, { email: user.email, userId: ipAddress });

    console.debug("🚀 ~ beforeSignUp ~ decision:", decision.conclusion);

    if (decision.isDenied()) {
      if (decision.reason.isEmail()) {
        let message: string;

        if (decision.reason.emailTypes.includes("INVALID")) {
          message = "Email address format is invalid. Is there a typo?";
        } else if (decision.reason.emailTypes.includes("DISPOSABLE")) {
          message = "We do not allow disposable email addresses.";
        } else if (decision.reason.emailTypes.includes("NO_MX_RECORDS")) {
          message = "Your email domain does not have an MX record. Is there a typo?";
        } else {
          message = "Invalid email or seems to be a disposable email.";
        }

        throw new Error(message);
      }
      throw new Error("Signup blocked by security rules");
    }

    return { user };
  },
};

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
    expiresIn: 1800, // 30 minutes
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
    emailValidationHook,
  ],
} satisfies BetterAuthOptions;
