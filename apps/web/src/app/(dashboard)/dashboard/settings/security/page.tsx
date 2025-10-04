import { Shield } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security Settings | Billiq AI",
  description: "Manage security settings and authentication",
};

export default function SecuritySettingsPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Shield /> Security Settings
      </h1>
      <p className="text-muted-foreground">Manage security settings and authentication.</p>
    </main>
  );
}
