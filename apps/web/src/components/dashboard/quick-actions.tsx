"use client";

import { cn } from "@billiq/ui/lib/utils";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Image, Mic, Plus, Video } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

interface QuickAction {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  gradient: string;
  iconBg: string;
}

const quickActions: QuickAction[] = [
  {
    id: "generate-image",
    title: "Generate Image",
    description: "Create AI-powered images",
    href: "/dashboard/images/generate",
    icon: Image,
    gradient: "from-rose-500/20 via-pink-500/10 to-transparent",
    iconBg: "bg-rose-500/10 text-rose-500",
  },
  {
    id: "create-video",
    title: "Create Video",
    description: "Generate stunning videos",
    href: "/dashboard/videos/generate",
    icon: Video,
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    iconBg: "bg-violet-500/10 text-violet-500",
  },
  {
    id: "text-to-speech",
    title: "Text to Speech",
    description: "Convert text to natural voice",
    href: "/dashboard/voice/tts",
    icon: Mic,
    gradient: "from-cyan-500/20 via-blue-500/10 to-transparent",
    iconBg: "bg-cyan-500/10 text-cyan-500",
  },
  {
    id: "build-agent",
    title: "Build Agent",
    description: "Create your AI assistant",
    href: "/dashboard/agents/create",
    icon: Bot,
    gradient: "from-emerald-500/20 via-green-500/10 to-transparent",
    iconBg: "bg-emerald-500/10 text-emerald-500",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" as const },
  },
};

export function QuickActions() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Quick Actions</h2>
          <p className="text-sm text-muted-foreground">Start creating with AI</p>
        </div>
        <Link
          href="/dashboard"
          className={cn(
            "flex items-center gap-1 text-sm text-muted-foreground",
            "transition-colors hover:text-foreground",
          )}
        >
          View all
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {quickActions.map((action) => (
          <motion.div key={action.id} variants={itemVariants}>
            <Link href={action.href}>
              <div
                className={cn(
                  "group relative overflow-hidden rounded-2xl",
                  "border border-border/50 bg-card p-5",
                  "transition-all duration-300",
                  "hover:border-border hover:shadow-lg",
                  "hover:-translate-y-1",
                )}
              >
                {/* Gradient background */}
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0",
                    "transition-opacity duration-300 group-hover:opacity-100",
                    action.gradient,
                  )}
                />

                {/* Content */}
                <div className="relative space-y-3">
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-xl",
                      "transition-all duration-300",
                      "group-hover:scale-110 group-hover:shadow-md",
                      action.iconBg,
                    )}
                  >
                    <action.icon className="h-6 w-6" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-semibold">{action.title}</h3>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                  </div>

                  {/* Arrow indicator */}
                  <div
                    className={cn(
                      "absolute right-4 top-4 opacity-0",
                      "transition-all duration-300",
                      "group-hover:opacity-100 group-hover:translate-x-1",
                    )}
                  >
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
