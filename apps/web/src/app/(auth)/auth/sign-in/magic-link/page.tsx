import { VerificationStatus } from "@/components/auth/verification-status";
import type { Metadata } from "next";
import MagicLinkSignin from "./magic-sing-in";

export const metadata: Metadata = {
  title: "Magic Link Sign In | BillIQ",
  description: "Sign in with your magic link",
};

export default async function MagicLinkPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const token = (await searchParams).token;

  if (!token) {
    return <VerificationStatus status="invalid" />;
  }

  return (
    <>
      <MagicLinkSignin token={token} />
    </>
  );
}
