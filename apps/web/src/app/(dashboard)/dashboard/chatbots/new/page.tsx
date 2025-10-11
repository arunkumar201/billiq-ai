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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@billiq/ui/components/ui/select";
import { Textarea } from "@billiq/ui/components/ui/textarea";
import { ArrowLeft, Save } from "lucide-react";
import { useRouter } from "next/navigation";

export default function NewChatbotPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create New Chatbot"
        description="Configure your AI chatbot with custom personality and capabilities"
        action={{
          label: "Save Chatbot",
          onClick: () => console.log("Saving..."),
          icon: Save,
        }}
      >
        <Button variant="outline" onClick={() => router.back()} className="gap-2">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </Button>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Set up the identity of your chatbot</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="chatbot-name">Chatbot Name</Label>
                <Input
                  id="chatbot-name"
                  placeholder="e.g., Customer Support Bot"
                  aria-label="Chatbot name"
                  aria-required="true"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="chatbot-description">Description</Label>
                <Textarea
                  id="chatbot-description"
                  placeholder="Describe your chatbot's purpose"
                  rows={3}
                  aria-label="Chatbot description"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="system-prompt">System Prompt</Label>
                <Textarea
                  id="system-prompt"
                  placeholder="Define the chatbot's personality and behavior..."
                  rows={6}
                  aria-label="System prompt"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Configuration</CardTitle>
              <CardDescription>Set chatbot parameters</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="model">AI Model</Label>
                <Select defaultValue="gpt-4">
                  <SelectTrigger id="model" aria-label="Select AI model">
                    <SelectValue placeholder="Select model" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gpt-4">GPT-4</SelectItem>
                    <SelectItem value="gpt-3.5">GPT-3.5</SelectItem>
                    <SelectItem value="claude">Claude</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="temperature">Temperature</Label>
                <Input
                  id="temperature"
                  type="number"
                  min="0"
                  max="2"
                  step="0.1"
                  defaultValue="0.7"
                  aria-label="Temperature"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="max-tokens">Max Tokens</Label>
                <Input
                  id="max-tokens"
                  type="number"
                  defaultValue="2048"
                  aria-label="Maximum tokens"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
