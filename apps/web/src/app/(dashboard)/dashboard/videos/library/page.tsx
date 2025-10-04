import { Folder } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Video Library | Billiq AI",
  description: "Browse and manage your video library",
};

export default function VideoLibraryPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Folder /> Video Library
      </h1>
      <p className="text-muted-foreground">Browse and manage your video library.</p>
    </main>
  );
}
