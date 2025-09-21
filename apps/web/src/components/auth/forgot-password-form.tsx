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
    resolver: zodResolver(ZForgotPasswordSchema),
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
      <div className="space-y-6">
        <div className="rounded-xl bg-green-50/80 backdrop-blur-sm border border-green-200/60 p-6 text-green-700 dark:bg-green-950/50 dark:border-green-800/60 dark:text-green-400">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <svg
                className="h-6 w-6 text-green-600 dark:text-green-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-base">Reset link sent!</h3>
              <p className="text-sm">Password reset link has been sent to your email address.</p>
              <p className="text-sm">
                Please check your inbox and follow the instructions to reset your password.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {serverError && (
        <div className="rounded-xl bg-red-50/80 backdrop-blur-sm border border-red-200/60 p-4 text-sm text-red-700 dark:bg-red-950/50 dark:border-red-800/60 dark:text-red-400">
          <div className="flex items-center gap-3">
            <svg className="h-5 w-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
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

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-3">
          <Label
            htmlFor="email"
            className="text-sm font-semibold text-slate-700 dark:text-slate-300"
          >
            Email address
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email address"
            autoComplete="email"
            disabled={isLoading || isMagicLinkLoading}
            {...register("email")}
            className={`h-12 w-full rounded-xl border-slate-300 bg-white/70 backdrop-blur-sm dark:bg-slate-800/50 dark:border-slate-600 dark:text-white dark:placeholder:text-slate-400 text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
              errors.email ? "border-red-500 ring-red-500 dark:border-red-400" : ""
            }`}
          />
          {errors.email && (
            <p className="text-sm text-red-500 dark:text-red-400 flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              {errors.email.message}
            </p>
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

        <div className="pt-4">
          <Button
            type="submit"
            className="w-full h-14 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-base font-semibold hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 dark:from-blue-600 dark:to-indigo-600 dark:hover:from-blue-700 dark:hover:to-indigo-700 dark:focus:ring-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
            disabled={isLoading || isMagicLinkLoading || !turnstileToken}
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-3">
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Sending reset link...
              </div>
            ) : (
              "Send reset link"
            )}
          </Button>
        </div>
      </form>
      {/* Sign in With Magic Link */}
      <div className="mt-8">
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-300 dark:border-slate-600" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white/80 dark:bg-black/80 backdrop-blur-sm px-4 py-1 text-slate-500 dark:text-slate-400 rounded-full">
              Or continue with
            </span>
          </div>
        </div>
        <Button
          onClick={handleMagicLink}
          variant="outline"
          disabled={isMagicLinkLoading || isLoading || !turnstileToken}
          className="w-full h-14 rounded-xl border-2 border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 backdrop-blur-sm shadow-sm hover:shadow-md transform hover:scale-[1.02] active:scale-[0.98]"
          aria-label="Sign in with magic link"
        >
          <MailIcon className="h-5 w-5" />
          {isMagicLinkLoading ? (
            <div className="flex items-center gap-3">
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Sending magic link...
            </div>
          ) : (
            "Sign in with magic link"
          )}
        </Button>
      </div>
    </div>
  );
}
