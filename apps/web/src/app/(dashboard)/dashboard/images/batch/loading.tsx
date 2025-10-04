import { Card, CardContent, CardHeader } from "@billiq/ui/components/ui/card";
import { Skeleton } from "@billiq/ui/components/ui/skeleton";

export default function BatchProcessingLoading() {
  return (
    <div className="space-y-6">
      {/* Header skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-8 w-[220px]" />
        <Skeleton className="h-4 w-[400px]" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left panel - Setup skeleton */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-[140px]" />
              <Skeleton className="h-4 w-[280px]" />
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Upload area skeleton */}
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8">
                <div className="text-center space-y-4">
                  <Skeleton className="h-12 w-12 mx-auto rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-[200px] mx-auto" />
                    <Skeleton className="h-4 w-[300px] mx-auto" />
                  </div>
                  <Skeleton className="h-10 w-[140px] mx-auto" />
                </div>
              </div>

              {/* Batch settings skeleton */}
              <div className="space-y-4">
                <Skeleton className="h-6 w-[120px]" />
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[80px]" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-4 w-[120px]" />
                  <Skeleton className="h-20 w-full" />
                </div>
              </div>

              {/* Action buttons skeleton */}
              <div className="flex gap-3 pt-4">
                <Skeleton className="h-10 w-[120px]" />
                <Skeleton className="h-10 w-[100px]" />
              </div>
            </CardContent>
          </Card>

          {/* Progress card skeleton */}
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-[160px]" />
            </CardHeader>
            <CardContent className="space-y-4">
              {Array.from({ length: 3 }, (_, i) => ({ id: `progress-${Date.now()}-${i}` })).map(
                (item) => (
                  <div key={item.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Skeleton className="h-4 w-[180px]" />
                      <Skeleton className="h-4 w-[60px]" />
                    </div>
                    <Skeleton className="h-2 w-full rounded-full" />
                  </div>
                ),
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right panel - Info skeleton */}
        <div className="space-y-6">
          {/* Stats card skeleton */}
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-[100px]" />
            </CardHeader>
            <CardContent className="space-y-4">
              {Array.from({ length: 4 }, (_, i) => ({ id: `stats-${Date.now()}-${i}` })).map(
                (item) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-5 w-[60px]" />
                  </div>
                ),
              )}
            </CardContent>
          </Card>

          {/* Recent batches skeleton */}
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-[120px]" />
            </CardHeader>
            <CardContent className="space-y-3">
              {Array.from({ length: 3 }, (_, i) => ({ id: `batch-${Date.now()}-${i}` })).map(
                (item) => (
                  <div key={item.id} className="flex items-center gap-3 p-2 rounded-lg border">
                    <Skeleton className="h-10 w-10 rounded-lg" />
                    <div className="flex-1 space-y-1">
                      <Skeleton className="h-4 w-[140px]" />
                      <div className="flex items-center gap-2">
                        <Skeleton className="h-3 w-[80px]" />
                        <Skeleton className="h-4 w-4 rounded-full" />
                      </div>
                    </div>
                  </div>
                ),
              )}
            </CardContent>
          </Card>

          {/* Tips card skeleton */}
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-[80px]" />
            </CardHeader>
            <CardContent className="space-y-2">
              {Array.from({ length: 4 }, (_, i) => ({ id: `tip-${Date.now()}-${i}` })).map(
                (item) => (
                  <div key={item.id} className="flex items-start gap-2">
                    <Skeleton className="h-4 w-4 mt-0.5" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                ),
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
