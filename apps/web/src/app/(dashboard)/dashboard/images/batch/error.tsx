"use client";

import { Button } from "@billiq/ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { AlertCircle, ArrowLeft, Layers, RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function BatchProcessingError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    console.error("Batch Processing Error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[500px] items-center justify-center">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
            <AlertCircle className="h-6 w-6 text-destructive" />
          </div>
          <CardTitle className="mt-4">Failed to load batch processing</CardTitle>
          <CardDescription>
            We encountered an issue while loading the batch processing interface. This could be due
            to a service interruption.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error.digest && (
            <div className="rounded-lg bg-muted p-3">
              <p className="text-xs font-mono text-muted-foreground">Error ID: {error.digest}</p>
            </div>
          )}
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button onClick={reset} className="flex-1">
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push("/dashboard/images")}
              className="flex-1"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Images
            </Button>
          </div>
          <div className="text-center">
            <Button
              variant="ghost"
              onClick={() => router.push("/dashboard/images/generate")}
              className="text-sm"
            >
              <Layers className="h-4 w-4 mr-2" />
              Single Generation
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
