import { Zap } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agent Workflows | Billiq AI",
  description: "Create and manage agent workflows and automations",
};

export default function AgentWorkflowsPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Zap /> Agent Workflows
      </h1>
      <p className="text-muted-foreground">Create and manage agent workflows and automations.</p>
    </main>
  );
}
