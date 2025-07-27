"use client";

import { type TForgotPasswordSchema, ZForgotPasswordSchema } from "@/contracts/auth";
import { authClient } from "@/lib/auth-client";
import { Button, Input, Label } from "@billiq/ui/components/index";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, MailIcon } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { TurnstileCaptcha, type TurnstileCaptchaRef } from "./turnstile-captcha";

export function ForgotPasswordForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isMagicLinkLoading, setIsMagicLinkLoading] = useState(false);
  const searchParams = useSearchParams();
  const turnstileRef = useRef<TurnstileCaptchaRef>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    getValues,
  } = useForm<TForgotPasswordSchema>({
    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    resolver: zodResolver(ZForgotPasswordSchema as unknown as any),
    defaultValues: {
      email: "",
    },
  });

  const handleMagicLink = async () => {
    setIsMagicLinkLoading(true);
    setServerError(null);

    const email = getValues("email");

    if (!email) {
      setServerError("Please enter your email address");
      setIsMagicLinkLoading(false);
      return;
    }

    if (!turnstileToken) {
      setServerError("Please complete the captcha verification");
      setIsMagicLinkLoading(false);
      return;
    }

    try {
      const result = await authClient.signIn.magicLink({
        email,
        fetchOptions: {
          headers: {
            "x-captcha-response": turnstileToken,
          },
        },
      });

      if (result.error) {
        setServerError(result.error.message || "Failed to send magic link. Please try again.");
        // Reset the captcha when there's an error
        if (turnstileRef.current) {
          turnstileRef.current.reset();
          setTurnstileToken(null);
        }
      } else {
        setIsSuccess(true);
        reset();
      }
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : "Failed to send magic link. Please try again.",
      );
      if (turnstileRef.current) {
        turnstileRef.current.reset();
        setTurnstileToken(null);
      }
    } finally {
      setIsMagicLinkLoading(false);
    }
  };

  const isLoading = isSubmitting;

  const onSubmit = async (data: TForgotPasswordSchema) => {
    setServerError(null);
    setIsSuccess(false);

    if (!turnstileToken) {
      setServerError("Please complete the captcha verification");
      return;
    }

    try {
      const result = await authClient.forgetPassword({
        email: data.email,
        redirectTo: "/auth/reset-password",
        fetchOptions: {
          headers: {
            "x-captcha-response": turnstileToken,
          },
        },
      });

      if (result.error) {
        setServerError(result.error.message || "Failed to send reset link. Please try again.");
        // Reset the captcha when there's an error
        if (turnstileRef.current) {
          turnstileRef.current.reset();
          setTurnstileToken(null);
        }
      } else {
        const params = new URLSearchParams(searchParams.toString());
        params.set("emailSent", "true");
        window.history.replaceState({}, "", `${window.location.pathname}?${params}`);
        reset();
        setIsSuccess(true);
      }
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : "Failed to send reset link. Please try again.",
      );
      if (turnstileRef.current) {
        // Reset the captcha when there's an error
        turnstileRef.current.reset();
        setTurnstileToken(null);
      }
    }
  };

  if (isSuccess || searchParams.get("emailSent") === "true") {
    return (
      <div className="space-y-4">
        <div className="rounded-md bg-green-50 p-4 text-sm text-green-600 dark:bg-green-950/50 dark:text-green-400">
          <p>Password reset link has been sent to your email address.</p>
          <p className="mt-2">
            Please check your inbox and follow the instructions to reset your password.
          </p>
        </div>
        <Link
          href="/auth/sign-in"
          className="mt-4 inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-500 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Forgot password?</h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Enter your email address and we'll send you a link to reset your password.
        </p>
      </div>

      {serverError && (
        <div className="rounded-md bg-red-50 p-4 text-sm text-red-600 dark:bg-red-950/50 dark:text-red-400">
          {serverError}
        </div>
      )}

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
            disabled={isLoading || isMagicLinkLoading}
            {...register("email")}
            className={`h-11 w-full rounded-lg border-gray-300 bg-white/50 backdrop-blur-sm dark:bg-gray-800/30 dark:border-gray-700 dark:text-white dark:placeholder:text-gray-500 ${
              errors.email ? "border-red-500 ring-red-500 dark:border-red-800" : ""
            }`}
          />
          {errors.email && (
            <p className="text-xs text-red-500 dark:text-red-400">{errors.email.message}</p>
          )}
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

        <div className="pt-2">
          <Button
            type="submit"
            className="mt-2 w-full h-12 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 text-base font-medium hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-70 dark:from-blue-600 dark:to-indigo-600 dark:hover:from-blue-700 dark:hover:to-indigo-700 dark:focus:ring-blue-600 transition-all duration-200 shadow-md hover:shadow-lg"
            disabled={isLoading || isMagicLinkLoading || !turnstileToken}
          >
            {isLoading ? "Sending reset link..." : "Send reset link"}
          </Button>
        </div>
      </form>
      {/* Sign in With Magic Link */}
      <div className="mt-5">
        <div className="relative mb-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300 dark:border-gray-700" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-2 text-gray-500 dark:bg-gray-900 dark:text-gray-400">
              Or continue with
            </span>
          </div>
        </div>
        <Button
          onClick={handleMagicLink}
          variant="outline"
          disabled={isMagicLinkLoading || isLoading || !turnstileToken}
          className="w-full h-12 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800/30 dark:text-gray-300 dark:hover:bg-gray-800/50 transition-colors duration-200 flex items-center justify-center gap-2 disabled:opacity-70"
          aria-label="Sign in with magic link"
        >
          <MailIcon className="h-5 w-5" />
          {isMagicLinkLoading ? "Sending magic link..." : "Sign in with magic link"}
        </Button>
      </div>

      <div className="mt-5 text-center text-sm text-gray-600 dark:text-gray-400">
        <Link
          href="/auth/sign-in"
          className="inline-flex items-center font-medium text-blue-600 hover:text-blue-500 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
