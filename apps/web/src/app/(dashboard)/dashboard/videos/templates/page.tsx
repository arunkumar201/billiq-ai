import { LayoutGrid } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Video Templates | Billiq AI",
  description: "Browse and use video templates",
};

export default function VideoTemplatesPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <LayoutGrid /> Video Templates
      </h1>
      <p className="text-muted-foreground">Browse and use video templates.</p>
    </main>
  );
}
