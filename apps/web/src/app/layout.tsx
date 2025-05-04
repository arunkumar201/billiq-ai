import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { QueryProvider } from "@/providers/query-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { DesignSystemProvider } from "@billiq/ui";
import type React from "react";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BillIQ - Intelligent Billing Management",
  description: "Manage your finances smarter with BillIQ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <QueryProvider>
            <DesignSystemProvider>{children}</DesignSystemProvider>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
