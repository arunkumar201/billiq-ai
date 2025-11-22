"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function NewWorkflowPage() {
  const router = useRouter();

  useEffect(() => {
    // Generate a temporary ID and redirect to the builder
    const tempId = `new-${Date.now()}`;
    router.replace(`/dashboard/workflows/${tempId}`);
  }, [router]);

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Loading workflow builder...</p>
      </div>
    </div>
  );
}
