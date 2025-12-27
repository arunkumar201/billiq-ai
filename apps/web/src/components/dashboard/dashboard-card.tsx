"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { cn } from "@billiq/ui/lib/utils";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowDown,
  ArrowUp,
  Bot,
  Clock,
  Database,
  DollarSign,
  FileText,
  HardDrive,
  Hash,
  LayoutDashboard,
  type LucideIcon,
  Minus,
  PlayCircle,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import type { ReactNode } from "react";

// Define available icon names - exported for use in other components
export type IconName =
  | "sparkles"
  | "bot"
  | "activity"
  | "zap"
  | "users"
  | "trending-up"
  | "dollar-sign"
  | "file-text"
  | "database"
  | "hash"
  | "hard-drive"
  | "clock"
  | "layout-dashboard"
  | "play-circle";

export interface DashboardCardProps {
  title: string;
  description?: string;
  icon?: IconName;
  value?: string | number;
  change?: {
    value: number;
    label: string;
    trend: "up" | "down" | "neutral";
  };
  children?: ReactNode;
  className?: string;
  footer?: ReactNode;
  accentColor?: "primary" | "chart-1" | "chart-2" | "chart-3" | "chart-4";
}

// Icon mapping inside the Client Component
const iconMap = {
  sparkles: Sparkles,
  bot: Bot,
  activity: Activity,
  zap: Zap,
  users: Users,
  "trending-up": TrendingUp,
  "dollar-sign": DollarSign,
  "file-text": FileText,
  database: Database,
  hash: Hash,
  "hard-drive": HardDrive,
  clock: Clock,
  "layout-dashboard": LayoutDashboard,
  "play-circle": PlayCircle,
} as const satisfies Record<IconName, LucideIcon>;

const accentGradients = {
  primary: "from-primary/20 via-primary/10 to-transparent",
  "chart-1": "from-chart-1/20 via-chart-1/10 to-transparent",
  "chart-2": "from-chart-2/20 via-chart-2/10 to-transparent",
  "chart-3": "from-chart-3/20 via-chart-3/10 to-transparent",
  "chart-4": "from-chart-4/20 via-chart-4/10 to-transparent",
};

const iconBgColors = {
  primary: "bg-primary/10 text-primary",
  "chart-1": "bg-chart-1/10 text-chart-1",
  "chart-2": "bg-chart-2/10 text-chart-2",
  "chart-3": "bg-chart-3/10 text-chart-3",
  "chart-4": "bg-chart-4/10 text-chart-4",
};

export function DashboardCard({
  title,
  description,
  icon,
  value,
  change,
  children,
  className,
  footer,
  accentColor = "primary",
}: DashboardCardProps) {
  // Map icon name to icon component
  const Icon = icon ? iconMap[icon as IconName] : null;

  return (
    <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2, ease: "easeOut" }}>
      <Card
        className={cn(
          "card-modern group relative overflow-hidden",
          "border-border/50 bg-card",
          "transition-all duration-300",
          className,
        )}
      >
        {/* Gradient accent at top */}
        <div
          className={cn(
            "absolute inset-x-0 top-0 h-24 bg-gradient-to-b opacity-50",
            "transition-opacity duration-300 group-hover:opacity-80",
            accentGradients[accentColor],
          )}
        />

        {/* Shine effect on hover */}
        <div
          className={cn(
            "absolute inset-0 opacity-0 transition-opacity duration-500",
            "bg-gradient-to-r from-transparent via-white/5 to-transparent",
            "group-hover:opacity-100",
          )}
          style={{
            transform: "translateX(-100%)",
            animation: "none",
          }}
        />

        <CardHeader className="relative flex flex-row items-start justify-between space-y-0 pb-3">
          <div className="space-y-1.5">
            <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
            {description && <CardDescription className="text-xs">{description}</CardDescription>}
          </div>
          {Icon && (
            <div
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                "transition-all duration-300",
                "group-hover:scale-110 group-hover:shadow-lg",
                iconBgColors[accentColor],
              )}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
          )}
        </CardHeader>

        <CardContent className="relative">
          {value !== undefined && (
            <div className="flex items-end justify-between gap-2">
              <div className="space-y-1">
                <motion.div
                  className="text-3xl font-bold tracking-tight"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {value}
                </motion.div>
                {change && (
                  <div
                    className={cn(
                      "flex items-center gap-1 text-xs font-medium",
                      change.trend === "up" && "text-emerald-600 dark:text-emerald-400",
                      change.trend === "down" && "text-rose-600 dark:text-rose-400",
                      change.trend === "neutral" && "text-muted-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-4 w-4 items-center justify-center rounded-full",
                        change.trend === "up" && "bg-emerald-100 dark:bg-emerald-900/30",
                        change.trend === "down" && "bg-rose-100 dark:bg-rose-900/30",
                        change.trend === "neutral" && "bg-muted",
                      )}
                    >
                      {change.trend === "up" && <ArrowUp className="h-3 w-3" />}
                      {change.trend === "down" && <ArrowDown className="h-3 w-3" />}
                      {change.trend === "neutral" && <Minus className="h-3 w-3" />}
                    </span>
                    <span>
                      {change.value}% {change.label}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
          {children}
          {footer && <div className="mt-4 border-t border-border/50 pt-4">{footer}</div>}
        </CardContent>
      </Card>
    </motion.div>
  );
}
