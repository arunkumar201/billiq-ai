import { FileText } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Audio Projects | Billiq AI",
  description: "Manage your audio projects and recordings",
};

export default function AudioProjectsPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <FileText /> Audio Projects
      </h1>
      <p className="text-muted-foreground">Manage your audio projects and recordings.</p>
    </main>
  );
}
