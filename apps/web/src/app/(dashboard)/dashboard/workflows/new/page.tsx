"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@billiq/ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { Input } from "@billiq/ui/components/ui/input";
import { Label } from "@billiq/ui/components/ui/label";
import { Textarea } from "@billiq/ui/components/ui/textarea";
import { ArrowLeft, Save } from "lucide-react";
import { useRouter } from "next/navigation";

export default function NewWorkflowPage() {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const handleSave = () => {
    // Implement save logic
    console.log("Saving workflow...");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create New Workflow"
        description="Build an automated workflow for your AI tasks"
        action={{
          label: "Save Workflow",
          onClick: handleSave,
          icon: Save,
        }}
      >
        <Button variant="outline" onClick={handleBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </Button>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Define the core details of your workflow</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="workflow-name">Workflow Name</Label>
                <Input
                  id="workflow-name"
                  placeholder="Enter workflow name"
                  aria-label="Workflow name"
                  aria-required="true"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="workflow-description">Description</Label>
                <Textarea
                  id="workflow-description"
                  placeholder="Describe what this workflow does"
                  rows={4}
                  aria-label="Workflow description"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Workflow Steps</CardTitle>
              <CardDescription>Configure the steps in your workflow</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex min-h-[200px] items-center justify-center rounded-lg border border-dashed">
                <p className="text-sm text-muted-foreground">Workflow builder coming soon...</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Settings</CardTitle>
              <CardDescription>Configure workflow options</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="trigger">Trigger Type</Label>
                <Input
                  id="trigger"
                  placeholder="Manual, Schedule, Event"
                  aria-label="Trigger type"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="timeout">Timeout (seconds)</Label>
                <Input
                  id="timeout"
                  type="number"
                  placeholder="300"
                  defaultValue="300"
                  aria-label="Timeout in seconds"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
