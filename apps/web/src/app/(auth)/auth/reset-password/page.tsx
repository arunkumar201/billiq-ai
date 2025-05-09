import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { ResetPasswordLoading } from "@/components/auth/reset-password-loading";
import { ResetPasswordStatus } from "@/components/auth/reset-password-status";
import { auth } from "@/lib/auth";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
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

  if (!token || token.length < 5) {
    return <ResetPasswordStatus status="invalid" />;
  }

  return (
    <Suspense fallback={<ResetPasswordLoading />}>
      <ResetPasswordForm token={token} />
    </Suspense>
  );
}
