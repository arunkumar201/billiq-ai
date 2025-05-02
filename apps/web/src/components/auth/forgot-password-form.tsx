'use client';

import { Button, Input, Label } from '@billiq/ui/components/index';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

// Form schema
const ForgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
});

type TForgotPasswordSchema = z.infer<typeof ForgotPasswordSchema>;

export function ForgotPasswordForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TForgotPasswordSchema>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: TForgotPasswordSchema) => {
    setIsLoading(true);
    setServerError(null);

    try {
      // Simulate API call
      console.log('Forgot password data:', data);
      // Add your password reset logic here
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSubmitSuccess(true);
    } catch (error) {
      console.error('Password reset request failed:', error);
      setServerError('Failed to process your request. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReturnToSignIn = () => {
    router.push('/auth/sign-in');
  };

  if (isSubmitSuccess) {
    return (
      <div className="space-y-6">
        <div className="rounded-md bg-green-50 p-4 text-sm text-green-600 dark:bg-green-950/50 dark:text-green-400">
          <p className="font-medium">Password reset link sent!</p>
          <p className="mt-2">
            If an account exists with that email address, we've sent instructions on how to reset
            your password. Please check your inbox.
          </p>
        </div>
        <Button
          type="button"
          className="mt-6 w-full h-12 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 text-base font-medium hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-70 dark:from-blue-600 dark:to-indigo-600 dark:hover:from-blue-700 dark:hover:to-indigo-700 dark:focus:ring-blue-600 transition-all duration-200 shadow-md hover:shadow-lg"
          onClick={handleReturnToSignIn}
        >
          Return to Sign In
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {serverError && (
        <div className="rounded-md bg-red-50 p-4 text-sm text-red-600 dark:bg-red-950/50 dark:text-red-400">
          {serverError}
        </div>
      )}

      <div className="rounded-md border border-blue-100 dark:border-blue-900/30 bg-blue-50/50 dark:bg-blue-900/10 p-4 text-sm text-blue-600 dark:text-blue-400">
        <p>Enter your email address and we'll send you a link to reset your password.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            disabled={isLoading}
            {...register('email')}
            className={`h-11 w-full rounded-lg border-gray-300 bg-white/50 backdrop-blur-sm dark:bg-gray-800/30 dark:border-gray-700 dark:text-white ${
              errors.email ? 'border-red-500 ring-red-500 dark:border-red-800' : ''
            }`}
          />
          {errors.email && (
            <p className="text-xs text-red-500 dark:text-red-400">{errors.email.message}</p>
          )}
        </div>

        <Button
          type="submit"
          className="mt-8 w-full h-12 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 text-base font-medium hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-70 dark:from-blue-600 dark:to-indigo-600 dark:hover:from-blue-700 dark:hover:to-indigo-700 dark:focus:ring-blue-600 transition-all duration-200 shadow-md hover:shadow-lg"
          disabled={isLoading}
        >
          {isLoading ? 'Sending...' : 'Send Reset Link'}
        </Button>
      </form>

      <div className="mt-6 text-center">
        <a
          href="/auth/sign-in"
          className="text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
        >
          Back to Sign In
        </a>
      </div>
    </div>
  );
}
