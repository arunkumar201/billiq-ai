import { VerifyEmail } from "@/components/auth/VerifyEmail";
import { VerificationLoading } from "@/components/auth/verification-loading";
import { VerificationStatus } from "@/components/auth/verification-status";
import { auth } from "@/lib/auth";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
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
  const session = await auth.api.getSession({
    headers: await headers(),
    query: {
      disableCookieCache: true,
    },
  });

  if (session) {
    redirect("/dashboard");
  }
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
