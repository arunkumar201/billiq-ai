import { PageHeader } from "@/components/dashboard/page-header";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { LayoutDashboard } from "lucide-react";
import { Suspense } from "react";
import { PlatformHealth, PlatformHealthSkeleton } from "./_components/platform-health";
import { RecentActivity, RecentActivitySkeleton } from "./_components/recent-activity";
import { ResourceUsage, ResourceUsageSkeleton } from "./_components/resource-usage";
import { StatsOverview, StatsOverviewSkeleton } from "./_components/stats-overview";

export const metadata = {
  title: "Dashboard Overview",
  description: "Monitor your AI platform performance and manage resources",
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard Overview"
        description="Monitor your AI platform performance and manage resources"
        icon={LayoutDashboard}
      />

      {/* Quick Actions - Full width modern cards */}
      <Suspense fallback={<StatsOverviewSkeleton />}>
        <QuickActions />
      </Suspense>

      {/* Stats Overview with accent colors */}
      <Suspense fallback={<StatsOverviewSkeleton />}>
        <StatsOverview />
      </Suspense>

      {/* Recent Activity - Full width */}
      <Suspense fallback={<RecentActivitySkeleton />}>
        <RecentActivity />
      </Suspense>

      {/* Platform Health & Usage */}
      <div className="grid gap-6 md:grid-cols-2">
        <Suspense fallback={<PlatformHealthSkeleton />}>
          <PlatformHealth />
        </Suspense>
        <Suspense fallback={<ResourceUsageSkeleton />}>
          <ResourceUsage />
        </Suspense>
      </div>
    </div>
  );
}
