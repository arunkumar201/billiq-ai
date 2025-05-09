import { AuthHeader } from "@/components/auth/auth-header";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import { auth } from "@/lib/auth";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Forgot Password | BillIQ",
  description: "Reset your password",
};

export default async function ForgotPasswordPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
    query: {
      disableCookieCache: true,
    },
  });

  if (session) {
    redirect("/dashboard");
  }
  return (
    <div>
      <AuthHeader title="Forgot Password" description="Reset your password" />
      <div className="mt-6">
        <ForgotPasswordForm />
      </div>
    </div>
  );
}
