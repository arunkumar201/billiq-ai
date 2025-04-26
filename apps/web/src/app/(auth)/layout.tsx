import type React from 'react';

export default async function AuthMainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
