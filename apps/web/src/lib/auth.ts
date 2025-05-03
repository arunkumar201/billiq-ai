import { env } from '@/env';
import { db } from '@billiq/database';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { nextCookies } from 'better-auth/next-js';
import type { BetterAuthOptions } from 'better-auth/types';

import { betterAuth } from 'better-auth';

export const CookiesExpiresIn = 60 * 60 * 24 * 30; // 30 days
const options = {
  database: prismaAdapter(db, {
    provider: 'postgresql',
  }),
  user: {
    additionalFields: {
      termsAccepted: {
        type: 'boolean',
        required: false,
        input: true,
        defaultValue: false,
      },
    },
  },
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    maxPasswordLength: 50,
    minPasswordLength: 4,
    sendResetPassword: async ({ user, url }) => {
      console.log('sendResetPassword', user, url);
    },
    resetPasswordTokenExpiresIn: 3600, // 1 hour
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
  appName: 'Billiq',
  session: {
    additionalFields: {
      termsAccepted: {
        type: 'boolean',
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
          console.log('before', user, ctx);
          return {
            data: {
              ...user,
            },
          };
        },
        after: async (user) => {
          console.log('after', user);
        },
      },
    },
  },
  advanced: {
    cookiePrefix: 'billiq_secure',
    useSecureCookies: process.env.NODE_ENV === 'production',
    cookies: {
      session: {
        attributes: {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'Strict',
          maxAge: CookiesExpiresIn,
          partitioned: true,
        },
      },
      refreshToken: {
        attributes: {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'Strict',
          maxAge: CookiesExpiresIn,
          partitioned: true,
        },
      },
      csrfToken: {
        attributes: {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'Strict',
        },
      },
    },
    ipAddress: {
      ipAddressHeaders: ['x-forwarded-for', 'x-real-ip'],
    },
    defaultCookieAttributes: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Strict',
      maxAge: CookiesExpiresIn,
      partitioned: true,
    },
  },
  plugins: [...(options.plugins ?? [])],
} satisfies BetterAuthOptions);

export type AuthUser = typeof auth.$Infer.Session.user;
export type AuthSession = typeof auth.$Infer.Session;
