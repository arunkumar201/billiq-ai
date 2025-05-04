import { AuthHeader } from "@/components/auth/auth-header";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forgot Password | BillIQ",
  description: "Reset your password",
};

export default function ForgotPasswordPage() {
  return (
    <div>
      <AuthHeader title="Forgot Password" description="Reset your password" />
      <div className="mt-6">
        <ForgotPasswordForm />
      </div>
    </div>
  );
}
