import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Dashboard | BillIQ",
  description: "Manage your billing and invoices with BillIQ",
};

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* You can add common layout elements here like navigation, sidebar, etc. */}
      <main>{children}</main>
    </div>
  );
}
