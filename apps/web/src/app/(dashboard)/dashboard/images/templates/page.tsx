import { Layout } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Templates | Billiq AI",
  description: "Explore and use pre-made image generation templates",
};

export default function TemplatesPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Layout /> Templates
      </h1>
      <p className="text-muted-foreground">Explore and use pre-made image generation templates.</p>
    </main>
  );
}
