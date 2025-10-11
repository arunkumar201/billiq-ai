import { Images } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery | Billiq AI",
  description: "Browse and manage your generated images",
};

export default function GalleryPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Images /> Gallery
      </h1>
      <p className="text-muted-foreground">Browse and manage your generated images.</p>
    </main>
  );
}
