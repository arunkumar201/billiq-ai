"use client";

import { Card } from "@billiq/ui/card";
import { Button } from "@billiq/ui/components/ui/button";
import { cn } from "@billiq/ui/lib/utils";
import { CheckCircle2, type LucideIcon, XCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

interface VerificationStatusProps {
  status: "invalid" | "failed" | "success" | "magic-link-success";
  className?: string;
  isPending?: boolean;
}

const statusConfig = {
  invalid: {
    title: "Invalid Verification Link",
    description: "The email verification link appears to be invalid or has expired.",
    icon: XCircle,
    iconClassName: "text-destructive",
    bgClassName: "bg-destructive/10 dark:bg-destructive/20",
    message:
      "Please request a new verification link or contact support if you continue to experience issues.",
    action: {
      href: "/auth/sign-in",
      label: "Return to Sign In",
      variant: "link" as const,
    },
  },
  failed: {
    title: "Verification Failed",
    description: "We couldn't verify your email address.",
    icon: XCircle,
    iconClassName: "text-destructive",
    bgClassName: "bg-destructive/10 dark:bg-destructive/20",
    message:
      "The verification link may have expired or is invalid. Please try requesting a new verification link.",
    action: {
      href: "/auth/sign-in",
      label: "Return to Sign In",
      variant: "link" as const,
    },
  },
  success: {
    title: "Email Verified!",
    description: "Your email has been successfully verified.",
    icon: CheckCircle2,
    iconClassName: "text-success",
    bgClassName: "bg-success/10 dark:bg-success/20",
    message:
      "Thank you for verifying your email address. You can now access all features of your account.",
    action: {
      href: "/dashboard",
      label: "Go to Dashboard",
      variant: "default" as const,
    },
  },
  "magic-link-success": {
    title: "Sign In Successful!",
    description: "You have successfully signed in with a magic link.",
    icon: CheckCircle2,
    iconClassName: "text-success",
    bgClassName: "bg-success/10 dark:bg-success/20",
    message:
      "You're now securely signed in to your account. You can start using all features of the application.",
    action: {
      href: "/dashboard",
      label: "Go to Dashboard",
      variant: "default" as const,
    },
  },
} satisfies Record<
  VerificationStatusProps["status"],
  {
    title: string;
    description: string;
    icon: LucideIcon;
    iconClassName: string;
    bgClassName: string;
    message: string;
    action: {
      href: string;
      label: string;
      variant: "default" | "link";
    };
  }
>;

export function VerificationStatus({
  status,
  className,
  isPending = false,
}: VerificationStatusProps) {
  const config = statusConfig[status];
  const [isTransitioning, startTransition] = useTransition();
  const router = useRouter();

  return (
    <Card className={cn("w-full", className)}>
      <div className="px-6 py-8 sm:p-8">
        <div className="space-y-6 text-center">
          {/* Icon */}
          <div
            className={cn(
              "mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full",
              config.bgClassName,
            )}
          >
            <config.icon className={cn("h-6 w-6", config.iconClassName)} />
          </div>

          {/* Content */}
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight">{config.title}</h2>
            <p className="text-sm text-muted-foreground">{config.description}</p>
          </div>

          {/* Message */}
          <p className="text-sm text-muted-foreground">{config.message}</p>

          {/* Action */}
          <Button
            size={config.action.variant === "default" ? "lg" : undefined}
            variant={config.action.variant}
            disabled={isPending || isTransitioning}
            onClick={() => {
              startTransition(() => {
                router.replace(config.action.href);
              });
            }}
          >
            {config.action.label} {isPending && "Loading..."}
          </Button>
        </div>
      </div>
    </Card>
  );
}
