import { Image } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Image Studio | Billiq AI",
  description: "Create professional images with AI",
};

export default function ImageStudioPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Image /> Image Studio
      </h1>
      <p className="text-muted-foreground">Create professional images with AI.</p>
    </main>
  );
}
