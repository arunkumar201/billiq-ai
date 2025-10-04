"use client";

import { EmptyState } from "@/components/dashboard/empty-state";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@billiq/ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { ArrowLeft, Key, Plus } from "lucide-react";
import { useRouter } from "next/navigation";

export default function APIKeysPage() {
  const router = useRouter();
  const hasAPIKeys = false;

  return (
    <div className="space-y-6">
      <PageHeader
        title="API Keys"
        description="Manage API keys to integrate with your applications"
        icon={Key}
        action={{
          label: "Create API Key",
          onClick: () => console.log("Creating API key..."),
          icon: Plus,
        }}
      >
        <Button variant="outline" onClick={() => router.back()} className="gap-2">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </Button>
      </PageHeader>

      {hasAPIKeys ? (
        <Card>
          <CardHeader>
            <CardTitle>Your API Keys</CardTitle>
            <CardDescription>
              Keep your API keys secure and never share them publicly
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">API keys list coming soon</p>
          </CardContent>
        </Card>
      ) : (
        <EmptyState
          icon={Key}
          title="No API keys yet"
          description="Create your first API key to start integrating BilliqAI into your applications."
          action={{
            label: "Create Your First API Key",
            onClick: () => console.log("Creating API key..."),
            icon: Plus,
          }}
        />
      )}
    </div>
  );
}
