import { AuthLayout } from "@/components/auth/auth-layout";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

type AuthRootLayoutProps = {
  children: ReactNode;
};

export default async function AuthRootLayout({ children }: AuthRootLayoutProps) {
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
    <AuthLayout
      title="Welcome to BillIQ AI"
      description="Sign in or create an account to get started"
    >
      {children}
    </AuthLayout>
  );
}
