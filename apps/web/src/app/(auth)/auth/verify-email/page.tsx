import { VerifyEmail } from "@/components/auth/VerifyEmail";
import { VerificationLoading } from "@/components/auth/verification-loading";
import { VerificationStatus } from "@/components/auth/verification-status";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Verify Email | BillIQ",
  description: "Verify your email address to continue",
};

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ token: string }>;
}) {
  const token = (await searchParams).token;

  if (!token) {
    return <VerificationStatus status="invalid" />;
  }

  return (
    <Suspense fallback={<VerificationLoading />}>
      <VerifyEmail token={token} />
    </Suspense>
  );
}
