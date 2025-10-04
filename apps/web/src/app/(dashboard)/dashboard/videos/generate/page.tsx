import { VideoIcon } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Generate Video | Billiq AI",
  description: "Generate videos using AI",
};

export default function GenerateVideoPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <VideoIcon /> Generate Video
      </h1>
      <p className="text-muted-foreground">Generate videos using AI.</p>
    </main>
  );
}
