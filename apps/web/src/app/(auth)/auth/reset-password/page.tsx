import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { ResetPasswordLoading } from "@/components/auth/reset-password-loading";
import { ResetPasswordStatus } from "@/components/auth/reset-password-status";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Reset Password | BillIQ",
  description: "Create a new password for your account",
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token: string }>;
}) {
  const token = (await searchParams).token;

  if (!token || token.length < 5) {
    return <ResetPasswordStatus status="invalid" />;
  }

  return (
    <Suspense fallback={<ResetPasswordLoading />}>
      <ResetPasswordForm token={token} />
    </Suspense>
  );
}
