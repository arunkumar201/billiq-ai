import { env } from '@/env';
import { db } from '@billiq/database';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { nextCookies } from 'better-auth/next-js';
import type { BetterAuthOptions } from 'better-auth/types';

import { betterAuth } from 'better-auth';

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
  rateLimit: {
    enabled: true,
    window: 5,
    max: 4,
  },
  emailAndPassword: {
    enabled: true,
    maxPasswordLength: 50,
    minPasswordLength: 4,
    sendResetPassword: async ({ user, url }) => {
      console.log('sendResetPassword', user, url);
    },
    resetPasswordTokenExpiresIn: 3600, // 1 hour
  },
  socialProviders: {
    github: {
      clientId: env.GITHUB_CLIENT_ID as string,
      clientSecret: env.GITHUB_CLIENT_SECRET as string,
    },
    google: {
      clientId: env.GOOGLE_CLIENT_ID as string,
      clientSecret: env.GOOGLE_CLIENT_SECRET as string,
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
  plugins: [...(options.plugins ?? [])],
});

export type AuthUser = typeof auth.$Infer.Session.user;
export type AuthSession = typeof auth.$Infer.Session;
