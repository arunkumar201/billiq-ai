import { AuthLayout } from '@/components/auth/auth-layout';
import type { ReactNode } from 'react';

type AuthRootLayoutProps = {
  children: ReactNode;
};

export default function AuthRootLayout({ children }: AuthRootLayoutProps) {
  return (
    <AuthLayout
      title="Welcome to BillIQ AI"
      description="Sign in or create an account to get started"
    >
      {children}
    </AuthLayout>
  );
}
