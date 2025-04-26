import { db } from '@billiq/database';
import { env } from '@billiq/env';
import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';

export const auth = betterAuth({
  database: prismaAdapter(db, {
    provider: 'postgresql',
    debugLogs: env.NEXT_PUBLIC_NODE_ENV === 'development',
  }),
  emailAndPassword: {
    enabled: true,
    async sendResetPassword(data, request) {
      // biome-ignore lint/suspicious/noConsoleLog: <explanation>
      console.log(data, request);
      // Send an email to the user with a link to reset their password
    },
  },
  socialProviders: {
    google: {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
    },
    github: {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
    },
  },

  /** if no database is provided, the user data will be stored in memory.
   * Make sure to provide a database to persist user data **/
});
