import { env } from '@billiq/env';
import { createAuthClient } from 'better-auth/react';

export const authClient = createAuthClient({
  baseURL: env.BETTER_AUTH_URL,
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
}) as any;

export const { signIn, signOut, signUp, useSession } = authClient;
