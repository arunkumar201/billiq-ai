"use client";

import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { EmptyState } from "@/components/dashboard/empty-state";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@billiq/ui/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@billiq/ui/components/ui/table";
import { Activity, FilePlus2, LayoutDashboard, PlayCircle, Users } from "lucide-react";
import { useRouter } from "next/navigation";

export default function WorkflowsPage() {
  const router = useRouter();
  const hasWorkflows = false; // Replace with actual data check

  const handleCreateWorkflow = () => {
    router.push("/dashboard/workflows/new");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Workflows"
        description="Manage and monitor your AI workflows"
        icon={LayoutDashboard}
        action={{
          label: "Create Workflow",
          onClick: handleCreateWorkflow,
          icon: FilePlus2,
        }}
      />

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Total Workflows"
          icon={LayoutDashboard}
          value="0"
          change={{ value: 0, label: "from last month", trend: "neutral" }}
        />
        <DashboardCard
          title="Active Workflows"
          icon={Activity}
          value="0"
          change={{ value: 0, label: "from last month", trend: "neutral" }}
        />
        <DashboardCard
          title="Total Executions"
          icon={PlayCircle}
          value="0"
          change={{ value: 0, label: "from last week", trend: "neutral" }}
        />
        <DashboardCard
          title="Active Users"
          icon={Users}
          value="0"
          change={{ value: 0, label: "from last month", trend: "neutral" }}
        />
      </div>

      {/* Workflows List or Empty State */}
      {hasWorkflows ? (
        <div className="rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Run</TableHead>
                <TableHead>Executions</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {/* Add workflow rows here */}
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground">
                  No workflows yet
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      ) : (
        <EmptyState
          icon={LayoutDashboard}
          title="No workflows yet"
          description="Get started by creating your first AI workflow. Automate tasks, connect services, and streamline your processes."
          action={{
            label: "Create Your First Workflow",
            onClick: handleCreateWorkflow,
            icon: FilePlus2,
          }}
        />
      )}
    </div>
  );
}
