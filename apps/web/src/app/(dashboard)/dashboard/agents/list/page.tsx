import { Bot } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Agents | Billiq AI",
  description: "View and manage your AI agents",
};

export default function MyAgentsPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Bot /> My Agents
      </h1>
      <p className="text-muted-foreground">View and manage your AI agents.</p>
    </main>
  );
}
