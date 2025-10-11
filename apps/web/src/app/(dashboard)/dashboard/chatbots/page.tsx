"use client";

import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { EmptyState } from "@/components/dashboard/empty-state";
import { PageHeader } from "@/components/dashboard/page-header";
import { Bot, MessageSquare, UserPlus, Users, Zap } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ChatbotsPage() {
  const router = useRouter();
  const hasChatbots = false;

  const handleCreateChatbot = () => {
    router.push("/dashboard/chatbots/new");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Chatbots"
        description="Create and manage AI-powered chatbots for your applications"
        icon={Bot}
        action={{
          label: "Create Chatbot",
          onClick: handleCreateChatbot,
          icon: UserPlus,
        }}
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Total Chatbots"
          icon={Bot}
          value="0"
          change={{ value: 0, label: "from last month", trend: "neutral" }}
        />
        <DashboardCard
          title="Active Conversations"
          icon={MessageSquare}
          value="0"
          change={{ value: 0, label: "from last week", trend: "neutral" }}
        />
        <DashboardCard
          title="Total Users"
          icon={Users}
          value="0"
          change={{ value: 0, label: "from last month", trend: "neutral" }}
        />
        <DashboardCard
          title="Avg Response Time"
          icon={Zap}
          value="0s"
          change={{ value: 0, label: "from last week", trend: "neutral" }}
        />
      </div>

      {!hasChatbots && (
        <EmptyState
          icon={Bot}
          title="No chatbots yet"
          description="Create your first AI chatbot to engage with users, answer questions, and automate customer support."
          action={{
            label: "Create Your First Chatbot",
            onClick: handleCreateChatbot,
            icon: UserPlus,
          }}
        />
      )}
    </div>
  );
}
