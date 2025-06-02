import type { Metadata } from "next";
import "./globals.css";

import { QueryProvider } from "@/providers/query-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { DesignSystemProvider } from "@billiq/ui";
import { Roboto_Mono } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import type React from "react";

const inter = Roboto_Mono({
  subsets: ["vietnamese"],
  weight: ["400", "100", "300", "500", "700"],
});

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
        <NextTopLoader
          color="#3498db"
          shadow="0 0 10px rgba(52, 152, 219, 0.7), 0 0 5px rgba(52, 152, 219, 0.7)"
          showSpinner={true}
          zIndex={1600}
          showAtBottom={false}
        />
        <ThemeProvider>
          <QueryProvider>
            <DesignSystemProvider>{children}</DesignSystemProvider>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
