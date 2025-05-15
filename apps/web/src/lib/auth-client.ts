import { env } from "@/env";
import { inferAdditionalFields, magicLinkClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import type { auth } from "./auth";

export const authClient = createAuthClient({
  baseURL: env.NEXT_PUBLIC_WEB_URL,
  plugins: [
    inferAdditionalFields<typeof auth>(),
    inferAdditionalFields({
      user: {
        termsAccepted: {
          type: "boolean",
          required: true,
          input: true,
        },
      },
    }),
    magicLinkClient(),
  ],
});

export const signIn = authClient.signIn;
export const signOut = authClient.signOut;
export const signUp = authClient.signUp;
export const useSession = authClient.useSession;
