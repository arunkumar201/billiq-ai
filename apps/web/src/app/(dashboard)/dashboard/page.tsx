"use client";

import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { useChatbotsStore } from "@/lib/stores/use-chatbots-store";
import { useDocumentsStore } from "@/lib/stores/use-documents-store";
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
import { cn } from "@billiq/ui/lib/utils";
import {
  Activity,
  ArrowRight,
  Bot,
  CheckCircle2,
  FileText,
  LayoutDashboard,
  LineChart,
  Mic,
  Sparkles,
  Video,
  Zap,
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const chatbots = useChatbotsStore((state) => state.chatbots);
  const documents = useDocumentsStore((state) => state.documents);

  const activeChatbots = chatbots.filter((bot) => bot.status === "active").length;
  const _readyDocuments = documents.filter((doc) => doc.status === "ready").length;
  const _totalConversations = chatbots.reduce((sum, bot) => sum + bot.conversationCount, 0);

  // Mock data for demonstration
  const recentActivity = [
    { id: 1, type: "image", action: "generated", item: "12 product images", time: "2 hours ago" },
    {
      id: 2,
      type: "video",
      action: "created",
      item: "Marketing explainer video",
      time: "4 hours ago",
    },
    {
      id: 3,
      type: "voice",
      action: "synthesized",
      item: "Podcast intro (2:30)",
      time: "5 hours ago",
    },
    {
      id: 4,
      type: "agent",
      action: "deployed",
      item: "Customer Support AI Agent",
      time: "6 hours ago",
    },
  ];

  const quickActions = [
    {
      label: "Generate Image",
      icon: Sparkles,
      href: "/dashboard/images/generate",
      color: "text-blue-600",
    },
    {
      label: "Create Video",
      icon: Video,
      href: "/dashboard/videos/create",
      color: "text-green-600",
    },
    { label: "Text to Speech", icon: Mic, href: "/dashboard/voice/tts", color: "text-purple-600" },
    {
      label: "Build AI Agent",
      icon: Bot,
      href: "/dashboard/agents/create",
      color: "text-orange-600",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard Overview"
        description="Monitor your AI platform performance and manage resources"
        icon={LayoutDashboard}
      />

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="AI Generations"
          icon={Sparkles}
          value="1,234"
          change={{ value: 24, label: "this month", trend: "up" }}
          footer={
            <div className="text-xs text-muted-foreground">
              Images: 456 • Videos: 123 • Voice: 655
            </div>
          }
        />
        <DashboardCard
          title="Active AI Agents"
          icon={Bot}
          value={activeChatbots}
          change={{ value: 12, label: "from last month", trend: "up" }}
          footer={
            <Link href="/dashboard/agents" className="text-xs text-primary hover:underline">
              Manage agents →
            </Link>
          }
        />
        <DashboardCard
          title="Credits Used"
          icon={Activity}
          value="2,456"
          change={{ value: -15, label: "of 5,000", trend: "neutral" }}
          footer={<Progress value={49} className="h-1" />}
        />
        <DashboardCard
          title="Saved This Month"
          icon={Zap}
          value="$312"
          change={{ value: 28, label: "vs separate tools", trend: "up" }}
          footer={
            <Link
              href="/dashboard/analytics/costs"
              className="text-xs text-primary hover:underline"
            >
              View breakdown →
            </Link>
          }
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Quick Actions */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {quickActions.map((action) => (
              <Link key={action.label} href={action.href}>
                <Button variant="ghost" className="w-full justify-start gap-3 h-auto py-3">
                  <div className={cn("p-2 rounded-lg bg-muted", action.color)}>
                    <action.icon className="h-4 w-4" />
                  </div>
                  <div className="text-left">
                    <p className="font-medium">{action.label}</p>
                    <p className="text-xs text-muted-foreground">Get started quickly</p>
                  </div>
                  <ArrowRight className="h-4 w-4 ml-auto" />
                </Button>
              </Link>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates across your platform</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => {
                const getIcon = () => {
                  switch (activity.type) {
                    case "image":
                      return Sparkles;
                    case "video":
                      return Video;
                    case "voice":
                      return Mic;
                    case "agent":
                      return Bot;
                    default:
                      return Activity;
                  }
                };
                const Icon = getIcon();

                return (
                  <div key={activity.id} className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <Icon className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm">
                        <span className="font-medium capitalize">{activity.action}</span>{" "}
                        <span className="text-muted-foreground">{activity.item}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Platform Health & Usage */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Platform Health</CardTitle>
                <CardDescription>System status and performance</CardDescription>
              </div>
              <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                <CheckCircle2 className="h-3 w-3 mr-1" />
                Operational
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">API Response Time</span>
                <span className="text-sm font-medium">45ms</span>
              </div>
              <Progress value={95} className="h-1" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Uptime (30 days)</span>
                <span className="text-sm font-medium">99.98%</span>
              </div>
              <Progress value={99.98} className="h-1" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Success Rate</span>
                <span className="text-sm font-medium">98.5%</span>
              </div>
              <Progress value={98.5} className="h-1" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Resource Usage</CardTitle>
                <CardDescription>Current plan utilization</CardDescription>
              </div>
              <Badge variant="outline">
                <Sparkles className="h-3 w-3 mr-1" />
                Pro Plan
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">AI Generations</span>
                <span className="text-sm">2,456 / 5,000</span>
              </div>
              <Progress value={49} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Storage Used</span>
                <span className="text-sm">2.4GB / 10GB</span>
              </div>
              <Progress value={24} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">AI Agents</span>
                <span className="text-sm">{activeChatbots} / 10</span>
              </div>
              <Progress value={activeChatbots * 10} className="h-2" />
            </div>
            <Button variant="outline" className="w-full mt-4">
              Upgrade Plan
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
