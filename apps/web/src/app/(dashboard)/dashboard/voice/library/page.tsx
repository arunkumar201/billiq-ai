import { AudioLines } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Voice Library | Billiq AI",
  description: "Browse and manage your voice audio library",
};

export default function VoiceLibraryPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <AudioLines /> Voice Library
      </h1>
      <p className="text-muted-foreground">Browse and manage your voice audio library.</p>
    </main>
  );
}
