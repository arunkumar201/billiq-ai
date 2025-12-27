import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { cn } from "@billiq/ui/lib/utils";
import { Activity, Bot, Mic, Sparkles, Video } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ActivityItem {
  id: number;
  type: "image" | "video" | "voice" | "agent";
  action: string;
  item: string;
  time: string;
}

// Server-side data fetching function
async function getRecentActivity(): Promise<ActivityItem[]> {
  // In production, this would fetch from your API/database
  await new Promise((resolve) => setTimeout(resolve, 150));

  return [
    {
      id: 1,
      type: "image",
      action: "generated",
      item: "12 product images",
      time: "2 hours ago",
    },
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
}

const activityIcons: Record<ActivityItem["type"], LucideIcon> = {
  image: Sparkles,
  video: Video,
  voice: Mic,
  agent: Bot,
};

const activityColors: Record<ActivityItem["type"], string> = {
  image: "bg-rose-500/10 text-rose-500",
  video: "bg-violet-500/10 text-violet-500",
  voice: "bg-cyan-500/10 text-cyan-500",
  agent: "bg-emerald-500/10 text-emerald-500",
};

export async function RecentActivity() {
  const activities = await getRecentActivity();

  return (
    <Card className="card-modern">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest updates across your platform</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const Icon = activityIcons[activity.type] || Activity;
            const colorClass = activityColors[activity.type] || "bg-muted text-muted-foreground";

            return (
              <div
                key={activity.id}
                className="group flex items-center gap-4 rounded-lg p-2 transition-colors hover:bg-muted/50"
              >
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-xl transition-transform group-hover:scale-110",
                    colorClass,
                  )}
                >
                  <Icon className="h-5 w-5" />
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
  );
}

export function RecentActivitySkeleton() {
  return (
    <Card className="card-modern">
      <CardHeader>
        <div className="h-6 w-32 rounded bg-muted animate-pulse" />
        <div className="h-4 w-48 rounded bg-muted animate-pulse" />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4 p-2">
              <div className="h-10 w-10 rounded-xl bg-muted animate-pulse" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-48 rounded bg-muted animate-pulse" />
                <div className="h-3 w-24 rounded bg-muted animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
