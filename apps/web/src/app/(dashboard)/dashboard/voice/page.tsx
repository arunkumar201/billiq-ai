import { Mic } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Voice Studio | Billiq AI",
  description: "Generate and process voice audio with AI",
};

export default function VoiceStudioPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Mic /> Voice Studio
      </h1>
      <p className="text-muted-foreground">Generate and process voice audio with AI.</p>
    </main>
  );
}
