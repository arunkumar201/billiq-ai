import { Users } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Avatars | Billiq AI",
  description: "Create and manage AI avatars for videos",
};

export default function AIAvatarsPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Users /> AI Avatars
      </h1>
      <p className="text-muted-foreground">Create and manage AI avatars for videos.</p>
    </main>
  );
}
