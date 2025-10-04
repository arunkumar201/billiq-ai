import { Plus } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Agent | Billiq AI",
  description: "Create a new AI agent or assistant",
};

export default function CreateAgentPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Plus /> Create Agent
      </h1>
      <p className="text-muted-foreground">Create a new AI agent or assistant.</p>
    </main>
  );
}
