import { Settings } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Agents | Billiq AI",
  description: "Manage and configure your AI agents",
};

export default function ManageAgentsPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Settings /> Manage Agents
      </h1>
      <p className="text-muted-foreground">Manage and configure your AI agents.</p>
    </main>
  );
}
