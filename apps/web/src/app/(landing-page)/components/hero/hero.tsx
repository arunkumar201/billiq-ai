"use client";

import { Button } from "@billiq/ui/button";
import { DotPattern, Sparkles } from "@billiq/ui/components/ui/colorful-theme";
import { motion } from "framer-motion";
import { Play, SparklesIcon, TrendingUp, Zap } from "lucide-react";
import Link from "next/link";
import { VideoModal } from "../video-modal/video-modal";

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
    loomUrl?: string; // Full Loom URL for demo
  };
}

export function Hero({ title, subtitle, primaryCta, secondaryCta }: HeroProps) {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* Enhanced dot pattern background */}
      <DotPattern
        dotColor="var(--primary)"
        dotSize={1.2}
        spacing={35}
        dotOpacity={0.3}
        className="opacity-50"
      />

      {/* Enhanced animated highlight overlay */}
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
                className="text-slate-900 dark:text-white flex items-center justify-center gap-3"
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
                className="inline-flex items-center gap-3 mt-6 px-6 py-3 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-full text-sm font-medium text-slate-700 dark:text-slate-300 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">👥</span>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span>25,000+ Active Users</span>
                </div>
                <div className="w-px h-4 bg-white/20" />
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-green-600 dark:text-green-400 font-semibold">
                    +127% this month
                  </span>
                </div>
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
              className="flex flex-wrap justify-center gap-8 mt-8 text-sm text-slate-500 dark:text-slate-400"
            >
              <motion.div
                className="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-full border border-green-200 dark:border-green-800"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xs">$</span>
                </div>
                <span className="text-green-700 dark:text-green-300 font-medium">
                  Save $300+/month
                </span>
              </motion.div>
              <motion.div
                className="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-full border border-blue-200 dark:border-blue-800"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <Zap className="h-4 w-4 text-white" />
                </div>
                <span className="text-blue-700 dark:text-blue-300 font-medium">
                  3x faster creation
                </span>
              </motion.div>
              <motion.div
                className="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20 rounded-full border border-purple-200 dark:border-purple-800"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span className="text-purple-700 dark:text-purple-300 font-medium">
                  No credit card required
                </span>
              </motion.div>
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
                {secondaryCta.loomUrl ? (
                  <VideoModal
                    loomUrl={secondaryCta.loomUrl}
                    trigger={
                      <Button
                        variant="outline"
                        size="lg"
                        className="bg-white/10 backdrop-blur-sm border-white/20 hover:border-white/40 text-slate-700 dark:text-white hover:text-blue-600 dark:hover:text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                              <Play className="h-5 w-5 text-current ml-0.5" fill="currentColor" />
                            </div>
                            <div className="absolute inset-0 bg-white/20 rounded-full animate-ping opacity-20" />
                          </div>
                          <div className="text-left">
                            <div className="text-sm font-medium">{secondaryCta.text}</div>
                            <div className="text-xs opacity-80">2 min overview</div>
                          </div>
                          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse ml-1" />
                        </div>
                      </Button>
                    }
                  />
                ) : (
                  <Button
                    variant="outline"
                    size="lg"
                    asChild
                    className="bg-white/10 backdrop-blur-sm border-white/20 hover:border-white/40 text-slate-700 dark:text-white hover:text-blue-600 dark:hover:text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Link href={secondaryCta.href} className="flex items-center gap-2">
                      <span className="text-lg">▶️</span>
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                      <span>{secondaryCta.text}</span>
                    </Link>
                  </Button>
                )}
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
