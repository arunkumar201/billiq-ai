"use client";
import { motion } from "framer-motion";
import {
  ChartBarStackedIcon,
  MessageSquareDiff,
  MoveDiagonal2Icon,
  SparklesIcon,
  TrendingUp,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import BilliqAILogo from "../common/billiqai-logo";
import { ThemeToggle } from "../ui/theme-toggle";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  description?: string;
}

export function AuthLayout({ children, title, description }: AuthLayoutProps) {
  const pathname = usePathname();
  const _isAuthFormPage = pathname === "/auth/sign-in" || pathname === "/auth/sign-up";

  const getPageContent = () => {
    if (pathname === "/auth/sign-in") {
      return {
        title: "Welcome back",
        description: "Sign in to your account to continue creating amazing AI content",
        badge: "Returning Creator",
      };
      // biome-ignore lint/style/noUselessElse: <explanation>
    } else if (pathname === "/auth/sign-up") {
      return {
        title: "Join 25,000+ creators",
        description: "Start creating professional AI content and save $300+ monthly",
        badge: "New Creator",
      };
      // biome-ignore lint/style/noUselessElse: <explanation>
    } else if (pathname === "/auth/forgot-password") {
      return {
        title: "Reset your password",
        description: "We'll send you a link to reset your password",
        badge: "Account Recovery",
      };
      // biome-ignore lint/style/noUselessElse: <explanation>
    } else if (pathname === "/auth/verify-email") {
      return {
        title: "Verify your email",
        description: "Check your email for a verification link",
        badge: "Email Verification",
      };
    }
    return {
      title: title || "Welcome to BilliqAI",
      description: description || "Sign in or create an account to get started",
      badge: "AI Platform",
    };
  };

  const pageContent = getPageContent();

  const features = [
    {
      icon: <SparklesIcon />,
      title: "Professional Image Studio",
      description:
        "Replace Midjourney & DALL-E subscriptions with high-quality AI image generation.",
    },
    {
      icon: <MoveDiagonal2Icon />,
      title: "Video Creation Suite",
      description: "Skip expensive tools like Runway. Create engaging videos with AI avatars.",
    },
    {
      icon: <MessageSquareDiff />,
      title: "Voice & Audio Studio",
      description: "Ditch ElevenLabs. Clone voices and generate speech in 50+ languages.",
    },
    {
      icon: <ChartBarStackedIcon />,
      title: "Smart Agent Builder",
      description: "Build custom AI assistants without coding. Automate your workflows.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 dark:from-slate-950 dark:via-black dark:to-blue-950/20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 w-full h-full">
        <motion.div
          className="absolute top-20 left-0 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-l from-green-500/10 to-blue-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-full blur-3xl"
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      </div>

      <header className="absolute top-0 left-0 right-0 z-50 border-b border-white/20 dark:border-neutral-800/50 bg-white/90 dark:bg-black/90 backdrop-blur-xl shadow-sm">
        <div className="flex h-20 items-center justify-between px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-8"
          >
            <Link href="/" className="flex items-center">
              <BilliqAILogo />
            </Link>

            <motion.div
              className="hidden md:flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link
                href="/"
                className="hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
              >
                Home
              </Link>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
              <span className="text-slate-700 dark:text-slate-300 font-medium">
                {pathname === "/auth/sign-in"
                  ? "Sign In"
                  : pathname === "/auth/sign-up"
                    ? "Sign Up"
                    : pathname === "/auth/forgot-password"
                      ? "Reset Password"
                      : pathname === "/auth/verify-email"
                        ? "Verify Email"
                        : "Authentication"}
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-4"
          >
            <ThemeToggle />

            {/* Help button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Link
                href="/support"
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 rounded-lg transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="hidden sm:inline">Help</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </header>

      <div className="flex min-h-screen pt-10 relative z-10">
        <motion.div
          className="hidden w-3/6 flex-col justify-between bg-gradient-to-br from-slate-50/50 via-white/30 to-blue-50/50 dark:from-slate-950/50 dark:via-black/30 dark:to-blue-950/50 backdrop-blur-sm p-16 lg:flex border-r border-white/20 dark:border-neutral-800/50"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex flex-col justify-center flex-1 -mt-4">
            <div className="max-w-lg">
              <motion.div
                className="mb-0 -mt-5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="inline-flex items-center rounded-full border border-blue-200/50 dark:border-blue-800/50 bg-gradient-to-r from-blue-50/80 to-purple-50/80 dark:from-blue-950/50 dark:to-purple-950/50 backdrop-blur-sm px-4 py-2 text-sm font-medium shadow-lg">
                  <motion.div
                    className="mr-2 h-2 w-2 rounded-full bg-green-500"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                  />
                  <SparklesIcon className="mr-2 h-3 w-3 text-blue-600 dark:text-blue-400" />
                  {pageContent.badge}
                </div>
              </motion.div>

              {/* Hero content with staggered animation */}
              <motion.h1
                className="mb-8 text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Create powerful
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
                  AI content
                </span>
                <br />
                in one platform
              </motion.h1>

              <motion.p
                className="mb-10 text-xl leading-relaxed text-slate-600 dark:text-slate-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                Replace multiple AI subscriptions with one unified platform. Create images, videos,
                voice content, and intelligent agents with professional quality.
              </motion.p>

              {/* Key benefits section */}
              <motion.div
                className="mb-10 grid grid-cols-2 gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <div className="flex items-center gap-3 p-3 bg-white/40 dark:bg-black/20 rounded-xl border border-white/30 dark:border-slate-700/30">
                  <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">$</span>
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white text-sm">
                      Save $300+
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">per month</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/40 dark:bg-black/20 rounded-xl border border-white/30 dark:border-slate-700/30">
                  <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                    <Zap className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white text-sm">
                      3x Faster
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">creation</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                {features.slice(0, 3).map((feature, _index) => (
                  <motion.div
                    key={feature.title}
                    className="flex items-center gap-3 group cursor-pointer"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/50 dark:to-blue-900/50 border border-blue-200/50 dark:border-blue-800/50 group-hover:shadow-lg transition-all duration-300">
                      <div className="h-5 w-5 text-blue-600 dark:text-blue-400">{feature.icon}</div>
                    </div>
                    <span className="font-medium text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {feature.title}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Enhanced bottom stats */}
          <motion.div
            className="border-t border-white/20 dark:border-neutral-800/50 pt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                <motion.div
                  className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 border-2 border-white dark:border-black"
                  whileHover={{ scale: 1.1, zIndex: 10 }}
                />
                <motion.div
                  className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 border-2 border-white dark:border-black"
                  whileHover={{ scale: 1.1, zIndex: 10 }}
                />
                <motion.div
                  className="h-8 w-8 rounded-full bg-gradient-to-br from-green-500 to-teal-600 border-2 border-white dark:border-black"
                  whileHover={{ scale: 1.1, zIndex: 10 }}
                />
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <span>Trusted by 25,000+ creators</span>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="h-3 w-3 text-green-500" />
                    <span className="text-green-600 dark:text-green-400 font-semibold text-xs">
                      +127% growth
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="flex w-full flex-col justify-center px-8 py-16 lg:w-2/5 lg:px-16 bg-white/50 dark:bg-black/30 backdrop-blur-sm min-h-screen lg:min-h-0"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <div className="mx-auto w-full max-w-md">
            {/* Mobile brand badge - only visible on mobile */}
            <motion.div
              className="mb-8 lg:hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="inline-flex items-center rounded-full border border-blue-200/50 dark:border-blue-800/50 bg-gradient-to-r from-blue-50/80 to-purple-50/80 dark:from-blue-950/50 dark:to-purple-950/50 backdrop-blur-sm px-4 py-2 text-sm font-medium shadow-lg">
                <motion.div
                  className="mr-2 h-2 w-2 rounded-full bg-green-500"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                />
                <SparklesIcon className="mr-2 h-3 w-3 text-blue-600 dark:text-blue-400" />
                {pageContent.badge}
              </div>
            </motion.div>

            {/* Form header with enhanced typography */}
            <motion.div
              className="mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
                {pageContent.title}
              </h1>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                {pageContent.description}
              </p>

              {/* Mobile feature highlights - only visible on mobile */}
              <div className="lg:hidden flex flex-wrap gap-2 mb-6">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-full border border-green-200/50 dark:border-green-800/50">
                  <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xs">$</span>
                  </div>
                  <span className="text-green-700 dark:text-green-300 font-medium text-xs">
                    Save $300+/month
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-full border border-blue-200/50 dark:border-blue-800/50">
                  <Zap className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                  <span className="text-blue-700 dark:text-blue-300 font-medium text-xs">
                    3x faster
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Form with animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {children}
            </motion.div>

            {/* Account links with enhanced styling */}
            <motion.div
              className="mt-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              {pathname === "/auth/sign-in" && (
                <div className="text-slate-600 dark:text-slate-400">
                  <span>Don't have an account? </span>
                  <Link
                    href="/auth/sign-up"
                    className="font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors underline underline-offset-4 decoration-blue-600/30 hover:decoration-blue-600/60"
                  >
                    Sign up
                  </Link>
                </div>
              )}

              {pathname === "/auth/sign-up" && (
                <div className="text-slate-600 dark:text-slate-400">
                  <span>Already have an account? </span>
                  <Link
                    href="/auth/sign-in"
                    className="font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors underline underline-offset-4 decoration-blue-600/30 hover:decoration-blue-600/60"
                  >
                    Sign in
                  </Link>
                </div>
              )}
            </motion.div>

            {/* Enhanced navigation section */}
            <motion.div
              className="mt-8 space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              {/* Navigation links based on current page */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
                {pathname === "/auth/forgot-password" && (
                  <Link
                    href="/auth/sign-in"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100/50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 transition-colors font-medium"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                    Back to sign in
                  </Link>
                )}

                {pathname === "/auth/verify-email" && (
                  <Link
                    href="/auth/sign-in"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100/50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 transition-colors font-medium"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                    Back to sign in
                  </Link>
                )}
              </div>

              {/* Additional footer links */}
              <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-200/50 dark:border-slate-700/50">
                <Link
                  href="/privacy"
                  className="hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                >
                  Terms of Service
                </Link>
                <Link
                  href="/security"
                  className="hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                >
                  Security
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
