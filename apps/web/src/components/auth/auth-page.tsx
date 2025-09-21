import { cn } from "@billiq/ui/lib/utils";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

interface AuthPageProps {
  children: ReactNode;
  title: string;
  description?: string;
  showBackLink?: boolean;
  backLinkText?: string;
  backLinkHref?: string;
}

export function AuthPage({
  children,
  title,
  description,
  showBackLink = true,
  backLinkText = "Back to sign in",
  backLinkHref = "/auth/sign-in",
}: AuthPageProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Simple header */}
      <header className="border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex h-16 items-center justify-between px-6">
          <Link href="/" className="flex items-center">
            <Image
              src="/billiq-ai.png"
              alt="BillIQ Logo"
              width={32}
              height={32}
              className="h-8 w-8"
              priority
            />
            <span className="ml-2 text-xl font-bold text-neutral-900 dark:text-white">BilliQ</span>
          </Link>
        </div>
      </header>

      {/* Content area */}
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Page header */}
          <div className="mb-10 text-center">
            <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              {title}
            </h1>
            {description && (
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{description}</p>
            )}
          </div>

          {/* Form content */}
          {children}

          {/* Back link */}
          {showBackLink && (
            <div className="mt-8 text-center">
              <Link
                href={backLinkHref}
                className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
              >
                ← {backLinkText.replace("hello", "")}
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
