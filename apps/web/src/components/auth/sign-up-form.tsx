'use client';

import { type TSignUpSchema, ZSignUpSchema } from '@/contracts/auth';
import { Button, Checkbox, Input, Label } from '@billiq/ui/components/index';
import { zodResolver } from '@hookform/resolvers/zod';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { AuthProviders } from './auth-providers';

export function SignUpForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TSignUpSchema>({
    resolver: zodResolver(ZSignUpSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      termsAccepted: false,
    },
  });

  const onSubmit = async (data: TSignUpSchema) => {
    setIsLoading(true);
    setServerError(null);

    try {
      // Simulate API call
      console.log('Sign up data:', data);
      // Add your sign-up logic here
      await new Promise((resolve) => setTimeout(resolve, 1500));
    } catch (error) {
      console.error('Sign up failed:', error);
      setServerError('Failed to create account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {serverError && (
        <div className="rounded-md bg-red-50 p-4 text-sm text-red-600 dark:bg-red-950/50 dark:text-red-400">
          {serverError}
        </div>
      )}

      <AuthProviders
        onProviderClick={(providerId) => {
          console.log(`Sign up with ${providerId}`);
        }}
      />

      <div className="relative flex items-center my-6">
        <div className="flex-grow border-t border-gray-200 dark:border-gray-800" />
        <span className="mx-4 flex-shrink text-sm text-gray-500 dark:text-gray-400">
          or continue with email
        </span>
        <div className="flex-grow border-t border-gray-200 dark:border-gray-800" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Full Name
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="John Doe"
            autoComplete="name"
            disabled={isLoading}
            {...register('name')}
            className={`h-11 w-full rounded-lg border-gray-300 bg-white/50 backdrop-blur-sm dark:bg-gray-800/30 dark:border-gray-700 dark:text-white dark:placeholder:text-gray-500 ${
              errors.name ? 'border-red-500 ring-red-500 dark:border-red-800' : ''
            }`}
          />
          {errors.name && (
            <p className="text-xs text-red-500 dark:text-red-400">{errors.name.message}</p>
          )}
        </div>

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
            className={`h-11 w-full rounded-lg border-gray-300 bg-white/50 backdrop-blur-sm dark:bg-gray-800/30 dark:border-gray-700 dark:text-white dark:placeholder:text-gray-500 ${
              errors.email ? 'border-red-500 ring-red-500 dark:border-red-800' : ''
            }`}
          />
          {errors.email && (
            <p className="text-xs text-red-500 dark:text-red-400">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="password"
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Password
          </Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              autoComplete="new-password"
              disabled={isLoading}
              {...register('password')}
              className={`h-11 w-full rounded-lg pr-10 border-gray-300 bg-white/50 backdrop-blur-sm dark:bg-gray-800/30 dark:border-gray-700 dark:text-white ${
                errors.password ? 'border-red-500 ring-red-500 dark:border-red-800' : ''
              }`}
            />
            <Button
              type="button"
              variant={'outline'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              onClick={() => setShowPassword(!showPassword)}
              disabled={isLoading}
            >
              {showPassword ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
            </Button>
          </div>
          {errors.password && (
            <p className="text-xs text-red-500 dark:text-red-400">{errors.password.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="confirmPassword"
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Confirm Password
          </Label>
          <div className="relative">
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="••••••••"
              autoComplete="new-password"
              disabled={isLoading}
              {...register('confirmPassword')}
              className={`h-11 w-full rounded-lg pr-10 border-gray-300 bg-white/50 backdrop-blur-sm dark:bg-gray-800/30 dark:border-gray-700 dark:text-white ${
                errors.confirmPassword ? 'border-red-500 ring-red-500 dark:border-red-800' : ''
              }`}
            />
            <Button
              type="button"
              variant={'outline'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              disabled={isLoading}
            >
              {showConfirmPassword ? (
                <EyeOffIcon className="h-5 w-5" />
              ) : (
                <EyeIcon className="h-5 w-5" />
              )}
            </Button>
          </div>
          {errors.confirmPassword && (
            <p className="text-xs text-red-500 dark:text-red-400">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <div className="flex  items-center justify-start space-x-2 pt-2">
          <Checkbox
            id="terms"
            {...register('termsAccepted')}
            className="mt-1 h-4 w-4 dark:border-gray-500"
            disabled={isLoading}
          />
          <Label
            htmlFor="terms"
            className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400"
          >
            I agree to the{' '}
            <Link
              href="/terms"
              className="font-medium text-blue-600 hover:text-blue-500 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
            >
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link
              href="/privacy"
              className="font-medium text-blue-600 hover:text-blue-500 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
            >
              Privacy Policy
            </Link>
          </Label>
        </div>
        {errors.termsAccepted && (
          <p className="text-xs text-red-500 dark:text-red-400">{errors.termsAccepted.message}</p>
        )}

        <Button
          type="submit"
          className="mt-8 w-full h-12 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 text-base font-medium hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-70 dark:from-blue-600 dark:to-indigo-600 dark:hover:from-blue-700 dark:hover:to-indigo-700 dark:focus:ring-blue-600 transition-all duration-200 shadow-md hover:shadow-lg"
          disabled={isLoading}
        >
          {isLoading ? 'Creating account...' : 'Create account'}
        </Button>
      </form>
    </div>
  );
}
