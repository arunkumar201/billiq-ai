import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { cn } from "@billiq/ui/lib/utils";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface DashboardCardProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  value?: string | number;
  change?: {
    value: number;
    label: string;
    trend: "up" | "down" | "neutral";
  };
  children?: ReactNode;
  className?: string;
  footer?: ReactNode;
}

export function DashboardCard({
  title,
  description,
  icon: Icon,
  value,
  change,
  children,
  className,
  footer,
}: DashboardCardProps) {
  return (
    <Card className={cn("transition-all hover:shadow-md", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="space-y-1">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          {description && <CardDescription className="text-xs">{description}</CardDescription>}
        </div>
        {Icon && (
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
          </div>
        )}
      </CardHeader>
      <CardContent>
        {value !== undefined && (
          <div className="flex items-baseline gap-2">
            <div className="text-2xl font-bold">{value}</div>
            {change && (
              <div
                className={cn(
                  "text-xs font-medium",
                  change.trend === "up" && "text-green-600 dark:text-green-400",
                  change.trend === "down" && "text-red-600 dark:text-red-400",
                  change.trend === "neutral" && "text-muted-foreground",
                )}
              >
                {change.trend === "up" && "↑"}
                {change.trend === "down" && "↓"}
                {change.value}% {change.label}
              </div>
            )}
          </div>
        )}
        {children}
        {footer && <div className="mt-4 border-t pt-4">{footer}</div>}
      </CardContent>
    </Card>
  );
}
