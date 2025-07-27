"use client";

import { ZResetPasswordSchema } from "@/contracts/auth";
import { authClient } from "@/lib/auth-client";
import { Alert, AlertDescription } from "@billiq/ui/components/ui/alert";
// import { useResetPasswordMutation } from '@/hooks/mutations/auth/auth-mutations';
import { Button } from "@billiq/ui/components/ui/button";
import { Card } from "@billiq/ui/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@billiq/ui/components/ui/form";
import { Input } from "@billiq/ui/input";
import { cn } from "@billiq/ui/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, EyeIcon, EyeOffIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { TurnstileCaptcha, type TurnstileCaptchaRef } from "./turnstile-captcha";

type ResetPasswordFormData = z.infer<typeof ZResetPasswordSchema>;

interface ResetPasswordFormProps {
  token: string;
}

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const router = useRouter();
  const turnstileRef = useRef<TurnstileCaptchaRef>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  // const { mutateAsync: resetPassword, isPending } = useResetPasswordMutation();

  const form = useForm<ResetPasswordFormData>({
    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    resolver: zodResolver(ZResetPasswordSchema as unknown as any),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: ResetPasswordFormData) => {
    try {
      setError(null);

      if (!turnstileToken) {
        setError("Please complete the captcha verification");
        return;
      }

      await authClient.resetPassword({
        newPassword: data.password,
        token,
        fetchOptions: {
          headers: {
            "x-captcha-response": turnstileToken,
          },
          onError: ({ error }) => {
            setError(
              error?.message || "Failed to reset password. Please try again or request a new link.",
            );
            // Reset the captcha when there's an error
            if (turnstileRef.current) {
              turnstileRef.current.reset();
              setTurnstileToken(null);
            }
          },
          onSuccess: () => {
            setIsSuccess(true);
            form.reset();
            // Redirect to sign in page after 3 seconds
            setTimeout(() => {
              router.push("/auth/sign-in");
            }, 3000);
          },
        },
      });
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
      console.error("Reset password error:", err);
      if (turnstileRef.current) {
        // Reset the captcha when there's an error
        turnstileRef.current.reset();
        setTurnstileToken(null);
      }
    }
  };

  const isSubmitting = form.formState.isSubmitting;
  return (
    <Card className={cn("w-full")}>
      <div className="px-6 py-8 sm:p-8">
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {isSuccess && (
          <Alert className="mb-6 border-success/50 text-success">
            <AlertDescription className="space-y-3">
              <p>Your password has been successfully reset!</p>
              <p className="text-sm text-muted-foreground">
                You will be redirected to the sign-in page in a few seconds...
              </p>
            </AlertDescription>
          </Alert>
        )}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your new password"
                        disabled={isSubmitting || isSuccess}
                        {...field}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={isSubmitting || isSuccess}
                      >
                        {showPassword ? (
                          <EyeOffIcon className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <EyeIcon className="h-4 w-4 text-muted-foreground" />
                        )}
                      </Button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm your new password"
                        disabled={isSubmitting || isSuccess}
                        {...field}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        disabled={isSubmitting || isSuccess}
                      >
                        {showConfirmPassword ? (
                          <EyeOffIcon className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <EyeIcon className="h-4 w-4 text-muted-foreground" />
                        )}
                      </Button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="my-4">
              <TurnstileCaptcha
                ref={turnstileRef}
                onSuccess={setTurnstileToken}
                onError={() => {
                  setTurnstileToken(null);
                  setError("Captcha verification failed. Please try again.");
                }}
                onExpire={() => {
                  setTurnstileToken(null);
                  setError("Captcha verification expired. Please try again.");
                }}
                theme="auto"
                responseField={true}
                responseFieldName="cf-turnstile-response"
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={isSubmitting || isSuccess || !turnstileToken}
            >
              {isSubmitting ? "Resetting Password..." : "Reset Password"}
            </Button>
          </form>
        </Form>
      </div>
    </Card>
  );
}
