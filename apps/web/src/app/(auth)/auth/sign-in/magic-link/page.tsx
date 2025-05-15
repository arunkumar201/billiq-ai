import { VerificationLoading } from "@/components/auth/verification-loading";
import { VerificationStatus } from "@/components/auth/verification-status";
import { auth } from "@/lib/auth";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { Suspense } from "react";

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
  const result = await auth.api.magicLinkVerify({
    query: {
      token,
    },
    headers: await headers(),
  });

  if (!result) {
    return <VerificationStatus status="failed" />;
  }

  return (
    <Suspense fallback={<VerificationLoading />}>
      <VerificationStatus status="magic-link-success" />
    </Suspense>
  );
}
