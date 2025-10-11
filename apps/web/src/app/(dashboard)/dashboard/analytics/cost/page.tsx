import { Badge } from "@billiq/ui/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { Calculator, DollarSign, TrendingDown, TrendingUp, Zap } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cost Analytics | Billiq AI",
  description: "Monitor your AI usage costs and spending patterns",
};

export default function CostAnalyticsPage() {
  // Mock cost data
  const costStats = {
    totalSpent: 127.85,
    thisMonth: 45.3,
    lastMonth: 38.2,
    avgDaily: 1.51,
    topService: "Image Generation",
  };

  const costBreakdown = [
    { service: "Image Generation", amount: 32.5, percentage: 71.7, change: 15.2 },
    { service: "API Calls", amount: 8.9, percentage: 19.6, change: -5.1 },
    { service: "Storage", amount: 2.4, percentage: 5.3, change: 2.3 },
    { service: "Bandwidth", amount: 1.5, percentage: 3.3, change: 0.8 },
  ];

  const dailyCosts = [
    { date: "2024-01-01", amount: 1.25 },
    { date: "2024-01-02", amount: 2.15 },
    { date: "2024-01-03", amount: 0.85 },
    { date: "2024-01-04", amount: 3.2 },
    { date: "2024-01-05", amount: 1.95 },
    { date: "2024-01-06", amount: 2.8 },
    { date: "2024-01-07", amount: 1.6 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Cost Analytics</h1>
          <p className="text-muted-foreground">Monitor your AI usage costs and spending patterns</p>
        </div>
      </div>

      {/* Cost Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${costStats.totalSpent}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <Calculator className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${costStats.thisMonth}</div>
            <div className="flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-green-500" />
              <p className="text-xs text-green-500">+18.6% from last month</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Daily Cost</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${costStats.avgDaily}</div>
            <p className="text-xs text-muted-foreground">Last 7 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top Service</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{costStats.topService}</div>
            <p className="text-xs text-muted-foreground">Highest cost</p>
          </CardContent>
        </Card>
      </div>

      {/* Cost Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Cost Breakdown</CardTitle>
          <CardDescription>Monthly spending by service category</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {costBreakdown.map((item) => (
              <div key={item.service} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="font-medium">{item.service}</div>
                  <Badge variant="secondary">{item.percentage}%</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">${item.amount}</span>
                  <div className="flex items-center gap-1">
                    {item.change > 0 ? (
                      <TrendingUp className="h-3 w-3 text-green-500" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-red-500" />
                    )}
                    <span
                      className={`text-xs ${item.change > 0 ? "text-green-500" : "text-red-500"}`}
                    >
                      {item.change > 0 ? "+" : ""}
                      {item.change}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Daily Cost Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Daily Cost Trend</CardTitle>
          <CardDescription>Your spending patterns over the last 7 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {dailyCosts.map((day, _index) => (
              <div key={day.date} className="flex items-center justify-between py-2">
                <span className="text-sm text-muted-foreground">
                  {new Date(day.date).toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-muted rounded-full h-2">
                    <div
                      className="bg-primary rounded-full h-2 transition-all"
                      style={{
                        width: `${(day.amount / Math.max(...dailyCosts.map((d) => d.amount))) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="font-medium w-12 text-right">${day.amount}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Cost Optimization Tips */}
      <Card>
        <CardHeader>
          <CardTitle>Cost Optimization Tips</CardTitle>
          <CardDescription>Ways to reduce your AI usage costs</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 mt-2" />
              <div>
                <p className="font-medium">Use batch processing</p>
                <p className="text-sm text-muted-foreground">
                  Process multiple images at once to reduce per-request overhead
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-2" />
              <div>
                <p className="font-medium">Optimize image resolution</p>
                <p className="text-sm text-muted-foreground">
                  Use lower resolutions for previews and prototypes
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-purple-500 mt-2" />
              <div>
                <p className="font-medium">Set usage alerts</p>
                <p className="text-sm text-muted-foreground">
                  Get notified when approaching your monthly budget limits
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
