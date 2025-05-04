"use client";
import {
  ChartBarStackedIcon,
  MessageSquareDiff,
  MoveDiagonal2Icon,
  SparklesIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { ThemeToggle } from "../ui/theme-toggle";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  description?: string;
}

export function AuthLayout({ children, title, description }: AuthLayoutProps) {
  const pathname = usePathname();
  const isAuthFormPage = pathname === "/auth/sign-in" || pathname === "/auth/sign-up";

  const features = [
    {
      icon: <ChartBarStackedIcon />,
      title: "chatDocs",
      description: "Create chat interfaces for your PDFs, web pages, and other document content.",
    },
    {
      icon: <MessageSquareDiff />,
      title: "Custom Chatbots",
      description: "Build specialized chatbots with custom logic using our MCP server framework.",
    },
    {
      icon: <MoveDiagonal2Icon />,
      title: "Multi-Model Support",
      description:
        "Leverage different LLM providers based on your specific needs and requirements.",
    },
  ];

  return (
    <div className="relative min-h-screen flex overflow-hidden bg-gradient-to-br from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      {/* Stylized background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Mesh gradient */}
        <div aria-hidden="true" className="absolute inset-0 dark:opacity-50">
          <div className="absolute h-[800px] w-[800px] rounded-full bg-gradient-to-br from-indigo-500/20 via-purple-500/5 to-pink-500/10 blur-[120px] -top-60 -left-60 opacity-70 dark:from-indigo-900/40 dark:via-purple-900/20 dark:to-pink-900/30" />
          <div className="absolute h-[800px] w-[800px] rounded-full bg-gradient-to-br from-blue-500/10 via-sky-500/5 to-cyan-500/15 blur-[120px] top-1/3 -right-60 opacity-70 dark:from-blue-900/30 dark:via-sky-900/20 dark:to-cyan-900/30" />
          <div className="absolute h-[600px] w-[600px] rounded-full bg-gradient-to-br from-rose-500/5 via-fuchsia-500/10 to-violet-500/20 blur-[120px] bottom-1/4 left-1/4 opacity-70 dark:from-rose-900/20 dark:via-fuchsia-900/30 dark:to-violet-900/40" />
        </div>

        {/* Subtle patterns for texture */}
        <div className="absolute inset-0 bg-[url('/topography.svg')] bg-repeat opacity-[0.015] dark:opacity-[0.03]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px] opacity-30 dark:opacity-20" />
      </div>

      {/* Top navigation */}
      <header className="absolute top-0 left-0 w-full px-6 py-4 flex items-center justify-between z-50">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300">
            BilliqAI
          </span>
        </Link>
        <ThemeToggle />
      </header>

      {/* Main content - Two column layout with adjusted proportions */}
      <div className="flex w-full min-h-screen">
        {/* Left column - Features showcase (narrower) */}
        <div className="hidden md:flex md:w-2/5 lg:w-1/3 bg-gradient-to-br from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 p-8 lg:p-10 flex-col justify-center relative border-r border-gray-100 dark:border-gray-800">
          <div className="max-w-md mx-auto space-y-10">
            {/* Hero section with enhanced typography */}
            <div className="space-y-4">
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-gray-900 dark:text-white">
                AI chatbots{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 dark:from-blue-400 dark:via-purple-400 dark:to-indigo-400">
                  reimagined
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 max-w-md leading-relaxed">
                Build powerful AI chatbots that interact with your documents, web pages, and
                knowledge bases.
              </p>
            </div>

            {/* Enhanced feature cards */}
            <div className="space-y-4">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="group rounded-xl bg-white dark:bg-gray-900 p-6 hover:shadow-[0_0_30px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_0_30px_rgba(255,255,255,0.04)] transition-all duration-300 border border-gray-100/80 dark:border-gray-800/80"
                >
                  <div className="flex gap-5 items-start">
                    <div className="rounded-lg p-3 text-white w-12 h-12 flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 group-hover:scale-110 transition-all duration-300 shadow-md">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Enhanced bonus feature card */}
              <div className="group rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/30 p-6 hover:shadow-[0_0_30px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-all duration-300 border border-blue-100/80 dark:border-blue-900/20">
                <div className="flex gap-5 items-start">
                  <div className="rounded-lg p-3 text-white w-12 h-12 flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 group-hover:scale-110 transition-all duration-300 shadow-md">
                    <SparklesIcon />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                      AI-Powered Analysis
                    </h3>
                    <p className="mt-2 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                      Get powerful insights from your conversations with advanced analytics and
                      trend detection.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column - Auth forms (wider) */}
        <div className="flex-1 md:w-3/5 lg:w-2/3 flex flex-col items-center justify-center p-4 sm:p-8 md:p-10 lg:p-16">
          <div className="w-full max-w-xl mx-auto pt-16 md:pt-0">
            {/* Auth Tabs or Title based on page */}
            {isAuthFormPage ? (
              <div className="mb-8">
                <h2 className="text-3xl font-bold tracking-tight text-center text-gray-900 dark:text-white mb-2">
                  {title}
                </h2>
                {description && (
                  <p className="text-center text-gray-600 dark:text-gray-400 text-lg">
                    {description}
                  </p>
                )}
                {/* <div className="mt-2">
									<AuthTabs />
								</div> */}
              </div>
            ) : (
              <div className="mb-3 text-center">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                  {title}
                </h2>
                {description && (
                  <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg">{description}</p>
                )}
              </div>
            )}

            {/* Auth form container - wider and more prominent */}
            <div className="relative rounded-xl overflow-hidden backdrop-blur-lg">
              {/* Enhanced glass morphism effect */}
              <div className="absolute inset-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border border-gray-100/70 dark:border-gray-800/70 shadow-[0_15px_50px_rgba(0,0,0,0.08)] dark:shadow-[0_15px_50px_rgba(0,0,0,0.25)]" />

              {/* Content with more padding */}
              <div className="relative p-8 sm:p-10">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/10 via-transparent to-indigo-50/10 dark:from-blue-900/5 dark:via-transparent dark:to-indigo-900/5 pointer-events-none" />
                <div className="relative">{children}</div>
              </div>
            </div>

            {/* Account links */}
            {pathname === "/auth/sign-in" && (
              <div className="mt-2 text-center">
                <span className="text-gray-600 dark:text-gray-400">Don't have an account? </span>
                <Link
                  href="/auth/sign-up"
                  className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                >
                  Create an account
                </Link>
              </div>
            )}

            {pathname === "/auth/sign-up" && (
              <div className="mt-2 text-center">
                <span className="text-gray-600 dark:text-gray-400">Already have an account? </span>
                <Link
                  href="/auth/sign-in"
                  className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                >
                  Sign in
                </Link>
              </div>
            )}

            {/* Help/support */}
            <div className="mt-10 text-center">
              <div className="inline-flex items-center justify-center gap-2 py-2 px-4 rounded-full text-sm bg-white/80 dark:bg-gray-800/60 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-800/80 transition-all duration-200 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_2px_8px_rgba(0,0,0,0.3)] backdrop-blur-sm border border-gray-100/90 dark:border-gray-800/60">
                <span>Need help?</span>
                <Link
                  href="/support"
                  className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                >
                  Contact support
                </Link>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="absolute bottom-4 text-center w-full text-xs text-gray-500 dark:text-gray-500">
            © {new Date().getFullYear()} BilliqAI. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  );
}
