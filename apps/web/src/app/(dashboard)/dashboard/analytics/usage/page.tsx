import { Badge } from "@billiq/ui/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { Progress } from "@billiq/ui/components/ui/progress";
import { Activity, Clock, Cpu, Database, Image } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Usage Analytics | Billiq AI",
  description: "Monitor your AI service usage and resource consumption",
};

export default function UsageAnalyticsPage() {
  // Mock usage data
  const usageStats = {
    totalRequests: 15420,
    successRate: 98.5,
    avgResponseTime: 2.3,
    peakHour: "14:00",
  };

  const serviceUsage = [
    { service: "Image Generation", current: 450, limit: 1000, percentage: 45 },
    { service: "API Calls", current: 8500, limit: 10000, percentage: 85 },
    { service: "Storage", current: 2100, limit: 5000, percentage: 42 },
    { service: "Bandwidth", current: 125, limit: 500, percentage: 25 },
  ];

  const hourlyUsage = [
    { hour: "00:00", requests: 45 },
    { hour: "02:00", requests: 32 },
    { hour: "04:00", requests: 28 },
    { hour: "06:00", requests: 65 },
    { hour: "08:00", requests: 120 },
    { hour: "10:00", requests: 185 },
    { hour: "12:00", requests: 220 },
    { hour: "14:00", requests: 245 },
    { hour: "16:00", requests: 195 },
    { hour: "18:00", requests: 150 },
    { hour: "20:00", requests: 95 },
    { hour: "22:00", requests: 75 },
  ];

  const recentActivity = [
    { action: "Image generated", service: "DALL-E 3", time: "2 minutes ago", status: "success" },
    {
      action: "Batch processing completed",
      service: "Stable Diffusion",
      time: "5 minutes ago",
      status: "success",
    },
    { action: "API call failed", service: "Image API", time: "8 minutes ago", status: "error" },
    { action: "Template used", service: "Templates", time: "12 minutes ago", status: "success" },
    { action: "Gallery updated", service: "Storage", time: "15 minutes ago", status: "success" },
  ];

  const getStatusBadge = (status: string) => {
    const variant =
      status === "success" ? "default" : status === "error" ? "destructive" : "secondary";
    return <Badge variant={variant}>{status}</Badge>;
  };

  const getUsageColor = (percentage: number) => {
    if (percentage >= 90) return "text-red-500";
    if (percentage >= 70) return "text-yellow-500";
    return "text-green-500";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Usage Analytics</h1>
          <p className="text-muted-foreground">
            Monitor your AI service usage and resource consumption
          </p>
        </div>
      </div>

      {/* Usage Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{usageStats.totalRequests.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{usageStats.successRate}%</div>
            <p className="text-xs text-muted-foreground">Last 7 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{usageStats.avgResponseTime}s</div>
            <p className="text-xs text-muted-foreground">Last 24 hours</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Peak Hour</CardTitle>
            <Cpu className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{usageStats.peakHour}</div>
            <p className="text-xs text-muted-foreground">Highest usage</p>
          </CardContent>
        </Card>
      </div>

      {/* Service Usage Limits */}
      <Card>
        <CardHeader>
          <CardTitle>Service Usage</CardTitle>
          <CardDescription>Current usage against your plan limits</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {serviceUsage.map((service) => (
              <div key={service.service} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{service.service}</span>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium ${getUsageColor(service.percentage)}`}>
                      {service.current.toLocaleString()} / {service.limit.toLocaleString()}
                    </span>
                    <Badge variant="outline">{service.percentage}%</Badge>
                  </div>
                </div>
                <Progress
                  value={service.percentage}
                  className={
                    service.percentage >= 90
                      ? "progress-red"
                      : service.percentage >= 70
                        ? "progress-yellow"
                        : ""
                  }
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Hourly Usage Pattern */}
      <Card>
        <CardHeader>
          <CardTitle>Hourly Usage Pattern</CardTitle>
          <CardDescription>Request distribution over the last 24 hours</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {hourlyUsage.map((hour) => (
              <div key={hour.hour} className="flex items-center gap-4">
                <span className="text-sm font-mono w-12 text-muted-foreground">{hour.hour}</span>
                <div className="flex-1 relative">
                  <div className="w-full bg-muted rounded-full h-3">
                    <div
                      className="bg-primary rounded-full h-3 transition-all"
                      style={{
                        width: `${(hour.requests / Math.max(...hourlyUsage.map((h) => h.requests))) * 100}%`,
                      }}
                    />
                  </div>
                </div>
                <span className="text-sm font-medium w-12 text-right">{hour.requests}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest API calls and service usage</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div
                key={`${activity.action}-${activity.time}`}
                className="flex items-center justify-between py-2 border-b last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-muted rounded-lg">
                    <Image className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.service}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusBadge(activity.status)}
                  <span className="text-sm text-muted-foreground">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
