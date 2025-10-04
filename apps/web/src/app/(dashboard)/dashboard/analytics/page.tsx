"use client";

import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { PageHeader } from "@/components/dashboard/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@billiq/ui/components/ui/tabs";
import { Activity, BarChart3, DollarSign, LineChart, TrendingUp, Users } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Monitor performance, usage, and costs across your platform"
        icon={LineChart}
      />

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="usage">Usage</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="costs">Costs</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <DashboardCard
              title="Total Requests"
              icon={Activity}
              value="0"
              change={{ value: 0, label: "from last month", trend: "neutral" }}
            />
            <DashboardCard
              title="Active Users"
              icon={Users}
              value="0"
              change={{ value: 0, label: "from last month", trend: "neutral" }}
            />
            <DashboardCard
              title="Success Rate"
              icon={TrendingUp}
              value="0%"
              change={{ value: 0, label: "from last week", trend: "neutral" }}
            />
            <DashboardCard
              title="Total Cost"
              icon={DollarSign}
              value="$0"
              change={{ value: 0, label: "from last month", trend: "neutral" }}
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Request Volume</CardTitle>
              <CardDescription>Daily request volume over the last 30 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex h-[300px] items-center justify-center rounded-lg border border-dashed">
                <p className="text-sm text-muted-foreground">Chart visualization coming soon</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="usage">
          <Card>
            <CardHeader>
              <CardTitle>Usage Metrics</CardTitle>
              <CardDescription>Detailed usage statistics and trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex h-[400px] items-center justify-center rounded-lg border border-dashed">
                <p className="text-sm text-muted-foreground">Usage metrics coming soon</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance">
          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
              <CardDescription>Response times and system performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex h-[400px] items-center justify-center rounded-lg border border-dashed">
                <p className="text-sm text-muted-foreground">Performance metrics coming soon</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="costs">
          <Card>
            <CardHeader>
              <CardTitle>Cost Analysis</CardTitle>
              <CardDescription>Breakdown of costs by service and usage</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex h-[400px] items-center justify-center rounded-lg border border-dashed">
                <p className="text-sm text-muted-foreground">Cost analysis coming soon</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
