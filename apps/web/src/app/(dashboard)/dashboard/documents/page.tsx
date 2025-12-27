"use client";

import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { EmptyState } from "@/components/dashboard/empty-state";
import { PageHeader } from "@/components/dashboard/page-header";
import { Database, FilePlus2, FileText, HardDrive } from "lucide-react";
import { useRouter } from "next/navigation";

export default function DocumentsPage() {
  const router = useRouter();
  const hasDocuments = false;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Documents"
        description="Manage documents and knowledge base for your AI chatbots"
        icon={FileText}
        action={{
          label: "Upload Document",
          onClick: () => router.push("/dashboard/documents/new"),
          icon: FilePlus2,
        }}
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Total Documents"
          icon="file-text"
          value="0"
          change={{ value: 0, label: "from last month", trend: "neutral" }}
        />
        <DashboardCard
          title="Storage Used"
          icon="database"
          value="0 MB"
          change={{ value: 0, label: "of 10 GB", trend: "neutral" }}
        />
        <DashboardCard
          title="Vector Embeddings"
          icon="database"
          value="0"
          change={{ value: 0, label: "from last week", trend: "neutral" }}
        />
        <DashboardCard
          title="Processing"
          icon="file-text"
          value="0"
          change={{ value: 0, label: "queued", trend: "neutral" }}
        />
      </div>

      {!hasDocuments && (
        <EmptyState
          icon={FileText}
          title="No documents yet"
          description="Upload documents to create a knowledge base for your AI chatbots. Supports PDF, DOCX, TXT, and more."
          action={{
            label: "Upload Your First Document",
            onClick: () => router.push("/dashboard/documents/new"),
            icon: FilePlus2,
          }}
        />
      )}
    </div>
  );
}
