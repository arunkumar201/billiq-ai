import { Wallet } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cost Breakdown | Billiq AI",
  description: "Analyze costs and spending across AI services",
};

export default function CostBreakdownPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Wallet /> Cost Breakdown
      </h1>
      <p className="text-muted-foreground">Analyze costs and spending across AI services.</p>
    </main>
  );
}
