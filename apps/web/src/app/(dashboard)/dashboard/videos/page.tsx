import { Video } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Video Suite | Billiq AI",
  description: "Create and edit videos with AI",
};

export default function VideoSuitePage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Video /> Video Suite
      </h1>
      <p className="text-muted-foreground">Create and edit videos with AI.</p>
    </main>
  );
}
