import { MicIcon } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Generate Voice | Billiq AI",
  description: "Generate voice audio using AI",
};

export default function GenerateVoicePage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <MicIcon /> Generate Voice
      </h1>
      <p className="text-muted-foreground">Generate voice audio using AI.</p>
    </main>
  );
}
