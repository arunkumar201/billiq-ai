import { BarChart2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Generation Stats | Billiq AI",
  description: "View detailed generation statistics and performance metrics",
};

export default function GenerationStatsPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <BarChart2 /> Generation Stats
      </h1>
      <p className="text-muted-foreground">
        View detailed generation statistics and performance metrics.
      </p>
    </main>
  );
}
