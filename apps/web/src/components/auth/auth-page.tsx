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
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12 sm:px-6">
      <div className="w-full max-w-md space-y-8">
        {/* Logo */}
        <div className="flex justify-center">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/billiq-ai.png"
              alt="BillIQ Logo"
              width={32}
              height={32}
              className="h-8 w-8"
              priority
            />
            <span className="text-xl font-bold text-blue-600">BilliQ</span>
          </Link>
        </div>

        {/* Content container */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md sm:p-8">
          {/* Header */}
          <div className="mb-6 space-y-2 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">{title}</h1>
            {description && <p className="text-sm text-gray-500">{description}</p>}
          </div>

          {/* Main content */}
          {children}
        </div>

        {/* Back link */}
        {showBackLink && (
          <div className="mt-6 text-center text-sm">
            <Link href={backLinkHref} className="font-medium text-blue-600 hover:text-blue-500">
              {backLinkText}hello
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
