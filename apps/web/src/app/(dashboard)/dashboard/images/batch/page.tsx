import { Layers } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Batch Processing | Billiq AI",
  description: "Process multiple images in batch operations",
};

export default function BatchPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Layers /> Batch Processing
      </h1>
      <p className="text-muted-foreground">Process multiple images in batch operations.</p>
    </main>
  );
}
