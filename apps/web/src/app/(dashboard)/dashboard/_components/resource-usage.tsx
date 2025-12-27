import { Badge } from "@billiq/ui/components/ui/badge";
import { Button } from "@billiq/ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { Progress } from "@billiq/ui/components/ui/progress";
import { Sparkles } from "lucide-react";
import Link from "next/link";

interface UsageMetric {
  label: string;
  used: number;
  total: number;
  unit?: string;
}

// Server-side data fetching function
async function getResourceUsage(): Promise<{
  plan: string;
  metrics: UsageMetric[];
}> {
  // In production, this would fetch from your API/database
  await new Promise((resolve) => setTimeout(resolve, 130));

  return {
    plan: "Pro Plan",
    metrics: [
      { label: "AI Generations", used: 2456, total: 5000 },
      { label: "Storage Used", used: 2.4, total: 10, unit: "GB" },
      { label: "AI Agents", used: 3, total: 10 },
    ],
  };
}

export async function ResourceUsage() {
  const usage = await getResourceUsage();

  return (
    <Card className="card-modern">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Resource Usage</CardTitle>
            <CardDescription>Current plan utilization</CardDescription>
          </div>
          <Badge variant="outline">
            <Sparkles className="mr-1 h-3 w-3" />
            {usage.plan}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {usage.metrics.map((metric) => {
          const percentage = Math.round((metric.used / metric.total) * 100);
          const displayUsed = metric.unit ? `${metric.used}${metric.unit}` : metric.used;
          const displayTotal = metric.unit ? `${metric.total}${metric.unit}` : metric.total;

          return (
            <div key={metric.label} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{metric.label}</span>
                <span className="text-sm">
                  {displayUsed} / {displayTotal}
                </span>
              </div>
              <Progress value={percentage} className="h-2" />
            </div>
          );
        })}
        <Button variant="outline" className="mt-4 w-full" asChild>
          <Link href="/dashboard/settings/billing">Upgrade Plan</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

export function ResourceUsageSkeleton() {
  return (
    <Card className="card-modern">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-6 w-32 rounded bg-muted animate-pulse" />
            <div className="h-4 w-40 rounded bg-muted animate-pulse" />
          </div>
          <div className="h-6 w-20 rounded-full bg-muted animate-pulse" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="h-4 w-28 rounded bg-muted animate-pulse" />
              <div className="h-4 w-20 rounded bg-muted animate-pulse" />
            </div>
            <div className="h-2 w-full rounded bg-muted animate-pulse" />
          </div>
        ))}
        <div className="mt-4 h-10 w-full rounded-md bg-muted animate-pulse" />
      </CardContent>
    </Card>
  );
}
