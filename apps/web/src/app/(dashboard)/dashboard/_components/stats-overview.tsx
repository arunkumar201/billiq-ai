import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { Progress } from "@billiq/ui/components/ui/progress";
import Link from "next/link";

// Server-side data fetching function
async function getStats() {
  // In production, this would fetch from your API/database
  // For now, returning mock data with a small delay to simulate network
  await new Promise((resolve) => setTimeout(resolve, 100));

  return {
    aiGenerations: {
      total: 1234,
      change: 24,
      breakdown: { images: 456, videos: 123, voice: 655 },
    },
    activeAgents: {
      count: 3,
      change: 12,
    },
    creditsUsed: {
      used: 2456,
      total: 5000,
      change: -15,
    },
    savings: {
      amount: 312,
      change: 28,
    },
  };
}

export async function StatsOverview() {
  const stats = await getStats();
  const creditsPercentage = Math.round((stats.creditsUsed.used / stats.creditsUsed.total) * 100);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <DashboardCard
        title="AI Generations"
        icon="sparkles"
        value={stats.aiGenerations.total.toLocaleString()}
        accentColor="primary"
        change={{ value: stats.aiGenerations.change, label: "this month", trend: "up" }}
        footer={
          <div className="text-xs text-muted-foreground">
            Images: {stats.aiGenerations.breakdown.images} • Videos:{" "}
            {stats.aiGenerations.breakdown.videos} • Voice: {stats.aiGenerations.breakdown.voice}
          </div>
        }
      />
      <DashboardCard
        title="Active AI Agents"
        icon="bot"
        value={stats.activeAgents.count}
        accentColor="chart-1"
        change={{ value: stats.activeAgents.change, label: "from last month", trend: "up" }}
        footer={
          <Link href="/dashboard/agents" className="text-xs text-primary hover:underline">
            Manage agents →
          </Link>
        }
      />
      <DashboardCard
        title="Credits Used"
        icon="activity"
        value={stats.creditsUsed.used.toLocaleString()}
        accentColor="chart-2"
        change={{
          value: creditsPercentage,
          label: `of ${stats.creditsUsed.total.toLocaleString()}`,
          trend: "neutral",
        }}
        footer={<Progress value={creditsPercentage} className="h-1" />}
      />
      <DashboardCard
        title="Saved This Month"
        icon="zap"
        value={`$${stats.savings.amount}`}
        accentColor="chart-3"
        change={{ value: stats.savings.change, label: "vs separate tools", trend: "up" }}
        footer={
          <Link href="/dashboard/analytics/costs" className="text-xs text-primary hover:underline">
            View breakdown →
          </Link>
        }
      />
    </div>
  );
}

export function StatsOverviewSkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="h-[180px] rounded-xl border border-border/50 bg-card p-5 animate-pulse"
        >
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="h-4 w-24 rounded bg-muted" />
              <div className="h-3 w-16 rounded bg-muted" />
            </div>
            <div className="h-10 w-10 rounded-xl bg-muted" />
          </div>
          <div className="mt-4 space-y-2">
            <div className="h-8 w-20 rounded bg-muted" />
            <div className="h-3 w-32 rounded bg-muted" />
          </div>
          <div className="mt-4 h-3 w-full rounded bg-muted" />
        </div>
      ))}
    </div>
  );
}
