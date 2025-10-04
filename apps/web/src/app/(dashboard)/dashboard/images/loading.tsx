import { PageSkeleton } from "@/components/dashboard/page-skeleton";
import { Card, CardContent, CardHeader } from "@billiq/ui/components/ui/card";
import { Skeleton } from "@billiq/ui/components/ui/skeleton";

export default function ImageStudioLoading() {
  return (
    <div className="space-y-6">
      {/* Header skeleton */}
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Skeleton className="h-10 w-10 rounded-lg" />
            <Skeleton className="h-8 w-[180px]" />
          </div>
          <Skeleton className="h-4 w-[320px]" />
        </div>
        <Skeleton className="h-10 w-[140px]" />
      </div>

      {/* Stats cards skeleton */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => ({ id: `stat-card-${Date.now()}-${i}` })).map(
          (item) => (
            <Card key={item.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <Skeleton className="h-4 w-[120px]" />
                <Skeleton className="h-8 w-8 rounded-lg" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-[80px]" />
                <Skeleton className="mt-2 h-3 w-[140px]" />
              </CardContent>
            </Card>
          ),
        )}
      </div>

      {/* Content grid skeleton */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-[160px]" />
              <Skeleton className="h-4 w-[220px]" />
            </CardHeader>
            <CardContent className="space-y-4">
              {Array.from({ length: 3 }, (_, i) => ({ id: `action-${Date.now()}-${i}` })).map(
                (item) => (
                  <div key={item.id} className="flex items-center gap-4 p-3 rounded-lg border">
                    <Skeleton className="h-12 w-12 rounded-lg" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-[280px]" />
                      <div className="flex items-center gap-2">
                        <Skeleton className="h-5 w-16" />
                        <Skeleton className="h-3 w-20" />
                      </div>
                    </div>
                  </div>
                ),
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Quick actions skeleton */}
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-[120px]" />
              <Skeleton className="h-4 w-[180px]" />
            </CardHeader>
            <CardContent className="space-y-2">
              {Array.from({ length: 3 }, (_, i) => ({ id: `quick-action-${Date.now()}-${i}` })).map(
                (item) => (
                  <div key={item.id} className="flex items-center gap-3 p-2">
                    <Skeleton className="h-4 w-4" />
                    <Skeleton className="h-4 w-[120px]" />
                  </div>
                ),
              )}
            </CardContent>
          </Card>

          {/* Popular models skeleton */}
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-[140px]" />
              <Skeleton className="h-4 w-[200px]" />
            </CardHeader>
            <CardContent className="space-y-3">
              {Array.from({ length: 3 }, (_, i) => ({ id: `model-${Date.now()}-${i}` })).map(
                (item) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-5 w-16" />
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
