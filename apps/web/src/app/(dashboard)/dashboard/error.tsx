"use client";

import { Button } from "@billiq/ui/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@billiq/ui/components/ui/card";
import { AlertCircle, RefreshCcw } from "lucide-react";
import { useEffect } from "react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Dashboard error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-gray-50 p-4 dark:bg-gray-900">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="text-center text-2xl font-bold flex items-center justify-center gap-2">
            <AlertCircle className="h-6 w-6 text-red-500" />
            Something went wrong
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="rounded-lg bg-red-50 p-4 text-red-800 dark:bg-red-900/20 dark:text-red-200">
              <p className="text-sm">{error.message || "An unexpected error occurred"}</p>
            </div>
            <Button onClick={() => reset()} className="w-full transition-all duration-200">
              Try again
              <RefreshCcw className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
