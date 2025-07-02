"use client";

import { type TSignUpSchema, ZSignUpSchema } from "@/contracts/auth";
// import { useSignUpMutation } from "@/hooks/mutations/auth";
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

export function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const router = useRouter();
  const [isSocialLoading, setIsSocialLoading] = useState(false);
  const [isPending, startTransition] = useTransition();
  const turnstileRef = useRef<TurnstileCaptchaRef>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  // const { mutateAsync: signUpMutation, isPending: isMutationPending } = useSignUpMutation();

  const {
    setValue,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TSignUpSchema>({
    resolver: zodResolver(ZSignUpSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      termsAccepted: false,
    },
  });

  const isLoading = isSubmitting || isSocialLoading || isPending;

  const onSubmit = async (data: TSignUpSchema) => {
    setServerError(null);

    if (!turnstileToken) {
      setServerError("Please complete the captcha verification");
      return;
    }

    try {
      // await signUpMutation(data);
      await authClient.signUp.email({
        email: data.email,
        password: data.password,
        name: `${data.firstName} ${data.lastName}`,
        termsAccepted: data.termsAccepted,
        callbackURL: "/auth/sign-in",
        fetchOptions: {
          headers: {
            "x-captcha-response": turnstileToken,
          },
          onSuccess: () => {
            reset();
            startTransition(() => {
              router.push("/auth/sign-in");
            });
          },
          onError: ({ error }) => {
            setServerError(error.message ?? "Failed to create account. Please try again.");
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
        error instanceof Error ? error.message : "Failed to create account. Please try again.",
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
              router.push("/dashboard");
            });
            setIsSocialLoading(false);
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
      setIsSocialLoading(false);
      console.error(error);
      setServerError("Failed to sign in with provider. Please try again.");
      if (turnstileRef.current) {
        // Reset the captcha when there's an error
        turnstileRef.current.reset();
        setTurnstileToken(null);
      }
    }
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);
  const toggleConfirmPasswordVisibility = () => setShowConfirmPassword(!showConfirmPassword);

  return (
    <div className="space-y-5">
      {serverError && (
        <div className="rounded-md bg-red-50 p-4 text-sm text-red-600 dark:bg-red-950/50 dark:text-red-400">
          {serverError}
        </div>
      )}
      <AuthProviders onProviderClick={handleProviderClick} disabled={isLoading} />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label
              htmlFor="firstName"
              className="text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              First Name
            </Label>
            <Input
              id="firstName"
              type="text"
              placeholder="John"
              autoComplete="given-name"
              disabled={isLoading}
              {...register("firstName")}
              className={`h-11 w-full rounded-lg border-gray-300 bg-white/50 backdrop-blur-sm dark:bg-gray-800/30 dark:border-gray-700 dark:text-white dark:placeholder:text-gray-500 ${
                errors.firstName ? "border-red-500 ring-red-500 dark:border-red-800" : ""
              }`}
            />
            {errors.firstName && (
              <p className="text-xs text-red-500 dark:text-red-400">{errors.firstName.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="lastName"
              className="text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Last Name
            </Label>
            <Input
              id="lastName"
              type="text"
              placeholder="Doe"
              autoComplete="family-name"
              disabled={isLoading}
              {...register("lastName")}
              className={`h-11 w-full rounded-lg border-gray-300 bg-white/50 backdrop-blur-sm dark:bg-gray-800/30 dark:border-gray-700 dark:text-white dark:placeholder:text-gray-500 ${
                errors.lastName ? "border-red-500 ring-red-500 dark:border-red-800" : ""
              }`}
            />
            {errors.lastName && (
              <p className="text-xs text-red-500 dark:text-red-400">{errors.lastName.message}</p>
            )}
          </div>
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
            Confirm Password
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

        <div className="flex items-center justify-start space-x-2 pt-2">
          <Checkbox
            id="termsAccepted"
            {...register("termsAccepted")}
            className="mt-1 h-4 w-4 dark:border-gray-500"
            disabled={isLoading}
            onCheckedChange={(checked) => {
              setValue("termsAccepted", checked === true);
            }}
          />
          <Label
            htmlFor="termsAccepted"
            className="flex flex-wrap items-center gap-2 mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400"
          >
            <span className="hidden md:block">I agree to the</span>
            <div className="flex items-center gap-2">
              <Link
                href="/terms"
                className="font-medium text-blue-600 hover:text-blue-500 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="font-medium text-blue-600 hover:text-blue-500 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
              >
                Privacy Policy
              </Link>
            </div>
          </Label>
        </div>
        {errors.termsAccepted && (
          <p className="text-xs text-red-500 dark:text-red-400">{errors.termsAccepted.message}</p>
        )}

        <div className="-my-3">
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
          {isLoading ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </div>
  );
}
