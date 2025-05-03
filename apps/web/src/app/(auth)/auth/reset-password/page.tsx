import { redirect } from 'next/navigation';

export default function ResetPasswordPage() {
  // This page should never be accessed directly
  // Users should either go to forgot-password or reset-password/[token]
  redirect('/auth/forgot-password');
}
