"use client";

import { Button } from "@billiq/ui/button";
import { DotPattern, Sparkles } from "@billiq/ui/components/ui/colorful-theme";
import { motion } from "framer-motion";
import { SparklesIcon } from "lucide-react";
import Link from "next/link";

interface HeroProps {
  title: string;
  subtitle: string;
  primaryCta: {
    text: string;
    href: string;
  };
  secondaryCta?: {
    text: string;
    href: string;
  };
}

export function Hero({ title, subtitle, primaryCta, secondaryCta }: HeroProps) {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* Dot pattern background */}
      <DotPattern
        dotColor="var(--primary)"
        dotSize={1.2}
        spacing={35}
        dotOpacity={0.3}
        className="opacity-50"
      />

      {/* Animated highlight overlay for section */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute top-20 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto container px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <Sparkles particleCount={8} className="inline-block">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight"
            >
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="block text-slate-900 dark:text-white flex items-center justify-center gap-3"
              >
                <span className="text-3xl">🚀</span>
                All-in-One
              </motion.span>

              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center justify-center gap-3"
              >
                <SparklesIcon className="h-12 w-12 text-blue-600" />
                AI Generation Studio
              </motion.span>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.4 }}
                className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-full text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                <span className="text-lg">👥</span>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                25,000+ Active Users
              </motion.div>
            </motion.h1>
          </Sparkles>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 1.0,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="relative mb-8"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="text-xl sm:text-2xl text-slate-600 dark:text-slate-300 leading-relaxed font-medium max-w-3xl mx-auto"
            >
              Replace multiple AI subscriptions with one powerful platform. Create professional
              content 3x faster and save $300+ monthly.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="flex flex-wrap justify-center gap-6 mt-6 text-sm text-slate-500 dark:text-slate-400"
            >
              <div className="flex items-center gap-2">
                <span className="text-base">💰</span>
                <span>Save $300+/month</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-base">⚡</span>
                <span>3x faster creation</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-base">✅</span>
                <span>No credit card</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 1.8,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-8"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative group"
            >
              <Button
                size="lg"
                asChild
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 border-0"
              >
                <Link href={primaryCta.href} className="flex items-center gap-2">
                  <span className="text-lg">🚀</span>
                  <span>{primaryCta.text}</span>
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{
                      duration: 1.5,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                  >
                    →
                  </motion.span>
                </Link>
              </Button>
            </motion.div>

            {secondaryCta && (
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative group"
              >
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 hover:border-blue-300 dark:hover:border-blue-500 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Link href={secondaryCta.href} className="flex items-center gap-2">
                    <span className="text-lg">▶️</span>
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    <span>{secondaryCta.text}</span>
                  </Link>
                </Button>
              </motion.div>
            )}
          </motion.div>

          {/* Feature Icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.0, duration: 0.6 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 max-w-2xl mx-auto"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl border border-blue-200 dark:border-blue-700"
            >
              <span className="text-2xl mb-2">🎨</span>
              <span className="text-xs font-medium text-blue-700 dark:text-blue-300">Images</span>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl border border-purple-200 dark:border-purple-700"
            >
              <span className="text-2xl mb-2">🎬</span>
              <span className="text-xs font-medium text-purple-700 dark:text-purple-300">
                Videos
              </span>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl border border-green-200 dark:border-green-700"
            >
              <span className="text-2xl mb-2">🎤</span>
              <span className="text-xs font-medium text-green-700 dark:text-green-300">Voice</span>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-xl border border-orange-200 dark:border-orange-700"
            >
              <span className="text-2xl mb-2">🤖</span>
              <span className="text-xs font-medium text-orange-700 dark:text-orange-300">
                AI Agents
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Gradient lines at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  );
}
