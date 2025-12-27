import { Badge } from "@billiq/ui/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { Progress } from "@billiq/ui/components/ui/progress";
import { CheckCircle2 } from "lucide-react";

interface HealthMetric {
  label: string;
  value: string;
  percentage: number;
}

// Server-side data fetching function
async function getPlatformHealth(): Promise<{
  status: "operational" | "degraded" | "outage";
  metrics: HealthMetric[];
}> {
  // In production, this would fetch from your API/database
  await new Promise((resolve) => setTimeout(resolve, 120));

  return {
    status: "operational",
    metrics: [
      { label: "API Response Time", value: "45ms", percentage: 95 },
      { label: "Uptime (30 days)", value: "99.98%", percentage: 99.98 },
      { label: "Success Rate", value: "98.5%", percentage: 98.5 },
    ],
  };
}

export async function PlatformHealth() {
  const health = await getPlatformHealth();

  return (
    <Card className="card-modern">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Platform Health</CardTitle>
            <CardDescription>System status and performance</CardDescription>
          </div>
          <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
            <CheckCircle2 className="mr-1 h-3 w-3" />
            {health.status === "operational" ? "Operational" : health.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {health.metrics.map((metric) => (
          <div key={metric.label} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{metric.label}</span>
              <span className="text-sm font-medium">{metric.value}</span>
            </div>
            <Progress value={metric.percentage} className="h-1" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function PlatformHealthSkeleton() {
  return (
    <Card className="card-modern">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-6 w-32 rounded bg-muted animate-pulse" />
            <div className="h-4 w-48 rounded bg-muted animate-pulse" />
          </div>
          <div className="h-6 w-24 rounded-full bg-muted animate-pulse" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="h-4 w-32 rounded bg-muted animate-pulse" />
              <div className="h-4 w-12 rounded bg-muted animate-pulse" />
            </div>
            <div className="h-1 w-full rounded bg-muted animate-pulse" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
