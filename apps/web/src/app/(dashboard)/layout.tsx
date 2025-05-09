import { auth } from "@/lib/auth";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
export const metadata: Metadata = {
  title: "Dashboard | BillIQ",
  description: "Manage your billing and invoices with BillIQ",
};

interface DashboardLayoutProps {
  children: ReactNode;
}

export default async function DashboardLayout({ children }: DashboardLayoutProps) {
  const session = await auth.api.getSession({
    headers: await headers(),
    query: {
      disableCookieCache: false,
    },
  });
  if (!session) {
    redirect("/auth/sign-in");
  }
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <main>{children}</main>
    </div>
  );
}
