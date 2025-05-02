import { AuthHeader } from '@/components/auth/auth-header';
import { SignInForm } from '@/components/auth/sign-in-form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign In | BilliqAI - AI Chatbot Platform',
  description:
    'Sign in to your BilliqAI account to manage your document-based AI chatbots and custom chatbot implementations.',
  keywords: 'AI chatbots, sign in, login, document chatbots, chatDocs',
};

export default function SignIn() {
  return (
    <>
      <AuthHeader
        title="Welcome back"
        description="Sign in to your account to continue building AI chatbots"
      />
      <SignInForm />
    </>
  );
}
