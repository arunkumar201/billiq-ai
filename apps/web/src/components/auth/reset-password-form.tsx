"use client";

import { type TResetPasswordSchema, ZResetPasswordSchema } from "@/contracts/auth";
import { useResetPasswordMutation } from "@/hooks/mutations/auth";
import { Button, Input, Label } from "@billiq/ui/components/index";
import { zodResolver } from "@hookform/resolvers/zod";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface ResetPasswordFormProps {
  token: string; // Token from the URL
}

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const router = useRouter();

  const { mutateAsync: resetPasswordMutation, isPending } = useResetPasswordMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<TResetPasswordSchema>({
    resolver: zodResolver(ZResetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const isLoading = isPending || isSubmitting;

  const onSubmit = async (data: TResetPasswordSchema) => {
    setServerError(null);

    try {
      await resetPasswordMutation({
        token,
        password: data.password,
      });
      reset();
      setIsSuccess(true);
      // Redirect to sign-in page after 3 seconds
      setTimeout(() => {
        router.push("/auth/sign-in");
      }, 3000);
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "Failed to reset password. Please try again or request a new reset link.",
      );
    }
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);
  const toggleConfirmPasswordVisibility = () => setShowConfirmPassword(!showConfirmPassword);

  if (isSuccess) {
    return (
      <div className="space-y-4">
        <div className="rounded-md bg-green-50 p-4 text-sm text-green-600 dark:bg-green-950/50 dark:text-green-400">
          <p>Your password has been successfully reset.</p>
          <p className="mt-2">You will be redirected to the sign-in page in a few seconds.</p>
        </div>
        <Link
          href="/auth/sign-in"
          className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-500 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
        >
          Sign in now
        </Link>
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

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <Label
            htmlFor="password"
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            New Password
          </Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              autoComplete="new-password"
              disabled={isLoading}
              {...register("password")}
              className={`h-11 w-full rounded-lg pr-10 border-gray-300 bg-white/50 backdrop-blur-sm dark:bg-gray-800/30 dark:border-gray-700 dark:text-white ${
                errors.password ? "border-red-500 ring-red-500 dark:border-red-800" : ""
              }`}
            />
            <Button
              type="button"
              variant="outline"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              onClick={togglePasswordVisibility}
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
            Confirm New Password
          </Label>
          <div className="relative">
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="••••••••"
              autoComplete="new-password"
              disabled={isLoading}
              {...register("confirmPassword")}
              className={`h-11 w-full rounded-lg pr-10 border-gray-300 bg-white/50 backdrop-blur-sm dark:bg-gray-800/30 dark:border-gray-700 dark:text-white ${
                errors.confirmPassword ? "border-red-500 ring-red-500 dark:border-red-800" : ""
              }`}
            />
            <Button
              type="button"
              variant="outline"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              onClick={toggleConfirmPasswordVisibility}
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

        <Button
          type="submit"
          className="mt-8 w-full h-12 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 text-base font-medium hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-70 dark:from-blue-600 dark:to-indigo-600 dark:hover:from-blue-700 dark:hover:to-indigo-700 dark:focus:ring-blue-600 transition-all duration-200 shadow-md hover:shadow-lg"
          disabled={isLoading}
        >
          {isLoading ? "Resetting password..." : "Reset password"}
        </Button>
      </form>
    </div>
  );
}
