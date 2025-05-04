import { AuthHeader } from "@/components/auth/auth-header";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password | BillIQ",
  description: "Create a new password for your account",
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token: string }>;
}) {
  const { token } = await searchParams;

  return (
    <div>
      <AuthHeader title="Reset Password" description="Create a new password for your account" />
      <div className="mt-6">
        <ResetPasswordForm token={token} />
      </div>
    </div>
  );
}
