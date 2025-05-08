"use client";

import { Button } from "@billiq/ui/button";
import { Card } from "@billiq/ui/card";
import { cn } from "@billiq/ui/lib/utils";
import { CheckCircle2, type LucideIcon, XCircle } from "lucide-react";
import Link from "next/link";

interface ResetPasswordStatusProps {
  status: "invalid" | "expired" | "success" | "error";
  className?: string;
}

const statusConfig = {
  invalid: {
    title: "Invalid Reset Link",
    description: "The password reset link appears to be invalid.",
    icon: XCircle,
    iconClassName: "text-destructive",
    bgClassName: "bg-destructive/10 dark:bg-destructive/20",
    message:
      "Please request a new password reset link or contact support if you continue to experience issues.",
    action: {
      href: "/auth/forgot-password",
      label: "Request New Link",
      variant: "link" as const,
    },
  },
  expired: {
    title: "Reset Link Expired",
    description: "The password reset link has expired.",
    icon: XCircle,
    iconClassName: "text-destructive",
    bgClassName: "bg-destructive/10 dark:bg-destructive/20",
    message:
      "For security reasons, password reset links expire after a certain time. Please request a new one.",
    action: {
      href: "/auth/forgot-password",
      label: "Request New Link",
      variant: "link" as const,
    },
  },
  error: {
    title: "Reset Failed",
    description: "We encountered an error while resetting your password.",
    icon: XCircle,
    iconClassName: "text-destructive",
    bgClassName: "bg-destructive/10 dark:bg-destructive/20",
    message:
      "An unexpected error occurred. Please try again or contact support if the issue persists.",
    action: {
      href: "/auth/forgot-password",
      label: "Try Again",
      variant: "link" as const,
    },
  },
  success: {
    title: "Password Reset Successfully!",
    description: "Your password has been updated.",
    icon: CheckCircle2,
    iconClassName: "text-success",
    bgClassName: "bg-success/10 dark:bg-success/20",
    message: "You can now sign in to your account with your new password.",
    action: {
      href: "/auth/sign-in",
      label: "Sign In",
      variant: "default" as const,
    },
  },
} satisfies Record<
  ResetPasswordStatusProps["status"],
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

export function ResetPasswordStatus({ status, className }: ResetPasswordStatusProps) {
  const config = statusConfig[status];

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
            asChild
            size={config.action.variant === "default" ? "lg" : undefined}
            variant={config.action.variant}
          >
            <Link href={config.action.href}>{config.action.label}</Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
