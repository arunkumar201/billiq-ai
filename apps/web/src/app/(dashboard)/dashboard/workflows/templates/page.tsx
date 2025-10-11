"use client";

import { EmptyState } from "@/components/dashboard/empty-state";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@billiq/ui/components/ui/badge";
import { Button } from "@billiq/ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { FileText, Sparkles, Zap } from "lucide-react";

const templates = [
  {
    id: 1,
    name: "Document Processing",
    description: "Automatically extract and analyze data from uploaded documents",
    category: "Documents",
    uses: 1234,
  },
  {
    id: 2,
    name: "Chatbot Integration",
    description: "Connect your chatbot to external APIs and services",
    category: "Chatbots",
    uses: 856,
  },
  {
    id: 3,
    name: "Analytics Dashboard",
    description: "Generate automated reports from your data sources",
    category: "Analytics",
    uses: 654,
  },
];

export default function WorkflowTemplatesPage() {
  const hasTemplates = templates.length > 0;

  const handleUseTemplate = (templateId: number) => {
    console.log("Using template:", templateId);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Workflow Templates"
        description="Start with pre-built templates to accelerate your workflow creation"
        icon={FileText}
      />

      {hasTemplates ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {templates.map((template) => (
            <Card key={template.id} className="flex flex-col transition-all hover:shadow-md">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>
                  <Badge variant="secondary">{template.category}</Badge>
                </div>
                <CardTitle className="mt-4">{template.name}</CardTitle>
                <CardDescription>{template.description}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Zap className="h-4 w-4" aria-hidden="true" />
                    <span>{template.uses.toLocaleString()} uses</span>
                  </div>
                  <Button size="sm" onClick={() => handleUseTemplate(template.id)}>
                    Use Template
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={FileText}
          title="No templates available"
          description="Check back later for pre-built workflow templates to help you get started quickly."
        />
      )}
    </div>
  );
}
