"use client";

import { type TSignInSchema, ZSignInSchema } from "@/contracts/auth";
// import { useSignInMutation } from "@/hooks/mutations/auth";
import { authClient } from "@/lib/auth-client";
import { Button, Checkbox, Input, Label } from "@billiq/ui/components/index";
import { zodResolver } from "@hookform/resolvers/zod";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { AuthProviders } from "./auth-providers";
import { TurnstileCaptcha, type TurnstileCaptchaRef } from "./turnstile-captcha";

export function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [rememberMe, setRememberMe] = useState(false);
  const [isSocialLoading, setIsSocialLoading] = useState(false);
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const turnstileRef = useRef<TurnstileCaptchaRef>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  // const { mutateAsync: signInMutation, isPending: isMutationPending } = useSignInMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<TSignInSchema>({
    resolver: zodResolver(ZSignInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const isLoading = isSubmitting || isSocialLoading || isPending;

  const onSubmit = async (data: TSignInSchema) => {
    setServerError(null);

    if (!turnstileToken) {
      setServerError("Please complete the captcha verification");
      return;
    }

    try {
      // await signInMutation({ ...data, rememberMe });
      await authClient.signIn.email({
        email: data.email,
        password: data.password,
        callbackURL: "/dashboard",
        rememberMe,
        fetchOptions: {
          headers: {
            "x-captcha-response": turnstileToken,
          },
          onSuccess: () => {
            reset();
            startTransition(() => {
              router.push("/dashboard");
            });
          },
          onError: ({ error }) => {
            setServerError(error.message ?? "Failed to sign in. Please try again.");
            // Reset the captcha when there's an error
            if (turnstileRef.current) {
              turnstileRef.current.reset();
              setTurnstileToken(null);
            }
          },
        },
      });
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : "Failed to sign in. Please try again.",
      );
      if (turnstileRef.current) {
        // Reset the captcha when there's an error
        turnstileRef.current.reset();
        setTurnstileToken(null);
      }
    }
  };

  const handleProviderClick = async (providerId: string) => {
    setServerError(null);
    setIsSocialLoading(true);
    try {
      await authClient.signIn.social({
        provider: providerId as "github" | "google",
        callbackURL: "/dashboard",
        fetchOptions: {
          headers: turnstileToken
            ? {
                "x-captcha-response": turnstileToken,
              }
            : undefined,
          onSuccess: () => {
            reset();
            startTransition(() => {
              window.location.href = "/dashboard";
              setIsSocialLoading(false);
            });
          },
          onError: () => {
            setServerError("Failed to sign in with provider. Please try again.");
            setIsSocialLoading(false);
            // Reset the captcha when there's an error
            if (turnstileRef.current) {
              turnstileRef.current.reset();
              setTurnstileToken(null);
            }
          },
        },
      });
    } catch (error) {
      console.error(error);
      setServerError("Failed to sign in with provider. Please try again.");
      setIsSocialLoading(false);
      if (turnstileRef.current) {
        // Reset the captcha when there's an error
        turnstileRef.current.reset();
        setTurnstileToken(null);
      }
    }
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  return (
    <div className="space-y-6">
      {serverError && (
        <div className="rounded-xl bg-red-50/80 backdrop-blur-sm border border-red-200/60 p-4 text-sm text-red-700 dark:bg-red-950/50 dark:border-red-800/60 dark:text-red-400">
          <div className="flex items-center gap-2">
            <svg className="h-4 w-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
            <span>{serverError}</span>
          </div>
        </div>
      )}
      <AuthProviders
        onProviderClick={(providerId) => {
          handleProviderClick(providerId);
        }}
        disabled={isLoading}
      />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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
            {...register("email")}
            className={`h-11 w-full rounded-lg border-gray-300 bg-white/50 backdrop-blur-sm dark:bg-gray-800/30 dark:border-gray-700 dark:text-white dark:placeholder:text-gray-500 ${
              errors.email ? "border-red-500 ring-red-500 dark:border-red-800" : ""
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
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              autoComplete="current-password"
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

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="rememberMe"
              checked={rememberMe}
              onCheckedChange={(checked) => setRememberMe(checked === true)}
              className="h-4 w-4 dark:border-gray-500"
              disabled={isLoading}
            />
            <Label htmlFor="rememberMe" className="text-sm text-gray-600 dark:text-gray-400">
              Remember me
            </Label>
          </div>
          <Link
            href="/auth/forgot-password"
            className="text-sm font-medium text-blue-600 hover:text-blue-500 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
          >
            Forgot password?
          </Link>
        </div>

        <div className="my-4">
          <TurnstileCaptcha
            ref={turnstileRef}
            onSuccess={setTurnstileToken}
            onError={() => {
              setTurnstileToken(null);
              setServerError("Captcha verification failed. Please try again.");
            }}
            onExpire={() => {
              setTurnstileToken(null);
              setServerError("Captcha verification expired. Please try again.");
            }}
            theme="auto"
            responseField={true}
            responseFieldName="cf-turnstile-response"
          />
        </div>

        <Button
          type="submit"
          className="mt-8 w-full h-12 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 text-base font-medium hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-70 dark:from-blue-600 dark:to-indigo-600 dark:hover:from-blue-700 dark:hover:to-indigo-700 dark:focus:ring-blue-600 transition-all duration-200 shadow-md hover:shadow-lg"
          disabled={isLoading || !turnstileToken}
        >
          {isLoading ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </div>
  );
}
