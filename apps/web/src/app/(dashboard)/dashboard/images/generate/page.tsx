import { Wand2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Generate Images | Billiq AI",
  description: "Create AI-generated images with powerful models",
};

export default function GeneratePage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Wand2 /> Generate Images
      </h1>
      <p className="text-muted-foreground">Create AI-generated images with powerful models.</p>
    </main>
  );
}
