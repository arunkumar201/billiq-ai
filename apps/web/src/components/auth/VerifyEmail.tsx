import { auth } from "@/lib/auth";
import { VerificationStatus } from "./verification-status";

export async function VerifyEmail({ token }: { token: string }) {
  try {
    //TEST
    await new Promise((resolve) => setTimeout(resolve, 5000));

    const result = await auth.api.verifyEmail({
      query: { token },
    });

    if (!result || result.status === false) {
      return <VerificationStatus status="failed" />;
    }

    return <VerificationStatus status="success" />;
  } catch (error) {
    console.error("Email verification error:", error);
    return <VerificationStatus status="failed" />;
  }
}
