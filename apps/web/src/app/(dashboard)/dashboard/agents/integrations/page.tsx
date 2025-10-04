import { Settings2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agent Integrations | Billiq AI",
  description: "Manage third-party integrations for your agents",
};

export default function AgentIntegrationsPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Settings2 /> Agent Integrations
      </h1>
      <p className="text-muted-foreground">Manage third-party integrations for your agents.</p>
    </main>
  );
}
