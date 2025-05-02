import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

import { DesignSystemProvider } from '@billiq/ui';
import type React from 'react';
const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'BillIQ - Intelligent Billing Management',
  description: 'Manage your finances smarter with BillIQ',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <DesignSystemProvider>{children}</DesignSystemProvider>
      </body>
    </html>
  );
}
