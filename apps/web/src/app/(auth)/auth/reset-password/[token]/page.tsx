import { AuthHeader } from '@/components/auth/auth-header';
import { ResetPasswordForm } from '@/components/auth/reset-password-form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reset Password | BillIQ',
  description: 'Create a new password for your account',
};

export default function ResetPasswordPage({
  params,
}: {
  params: { token: string };
}) {
  const { token } = params;

  return (
    <div>
      <AuthHeader title="Reset Password" description="Create a new password for your account" />
      <div className="mt-6">
        <ResetPasswordForm token={token} />
      </div>
    </div>
  );
}
