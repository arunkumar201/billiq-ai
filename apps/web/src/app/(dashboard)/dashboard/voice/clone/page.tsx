import { Copy } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Voice Cloning | Billiq AI",
  description: "Clone and replicate voices using AI",
};

export default function VoiceCloningPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Copy /> Voice Cloning
      </h1>
      <p className="text-muted-foreground">Clone and replicate voices using AI.</p>
    </main>
  );
}
