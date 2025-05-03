import type React from 'react';

export default function DashboardRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex h-screen w-screen items-center justify-center">{children}</div>;
}
