import { Mic } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Text to Speech | Billiq AI",
  description: "Convert text to natural speech using AI",
};

export default function TextToSpeechPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Mic /> Text to Speech
      </h1>
      <p className="text-muted-foreground">Convert text to natural speech using AI.</p>
    </main>
  );
}
