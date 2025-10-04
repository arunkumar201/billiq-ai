import { Card, CardContent, CardHeader } from "@billiq/ui/components/ui/card";
import { Skeleton } from "@billiq/ui/components/ui/skeleton";

export default function TemplatesLoading() {
  return (
    <div className="space-y-6">
      {/* Header skeleton */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-[180px]" />
          <Skeleton className="h-4 w-[340px]" />
        </div>
        <Skeleton className="h-10 w-[140px]" />
      </div>

      {/* Search and filters skeleton */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1 max-w-sm">
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-10 w-[100px]" />
          <Skeleton className="h-10 w-[120px]" />
        </div>
      </div>

      {/* Categories skeleton */}
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 8 }, (_, i) => ({ id: `category-${Date.now()}-${i}` })).map(
          (item) => (
            <Skeleton key={item.id} className="h-8 w-[80px] rounded-full" />
          ),
        )}
      </div>

      {/* Templates grid skeleton */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 12 }, (_, i) => ({ id: `template-${Date.now()}-${i}` })).map(
          (item) => (
            <Card key={item.id} className="group overflow-hidden hover:shadow-md transition-shadow">
              <div className="relative">
                <Skeleton className="aspect-[4/3] w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-3 left-3 right-3">
                    <Skeleton className="h-5 w-3/4 mb-2" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
                <div className="absolute top-3 right-3">
                  <Skeleton className="h-6 w-6 rounded-full" />
                </div>
              </div>
              <CardContent className="p-4">
                <Skeleton className="h-5 w-full mb-2" />
                <Skeleton className="h-3 w-3/4 mb-3" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Skeleton className="h-4 w-4 rounded-full" />
                    <Skeleton className="h-3 w-[60px]" />
                  </div>
                  <div className="flex items-center gap-1">
                    <Skeleton className="h-4 w-4" />
                    <Skeleton className="h-3 w-6" />
                  </div>
                </div>

                <div className="flex gap-1 mt-3">
                  {Array.from({ length: 3 }, (_, j) => ({ id: `tag-${Date.now()}-${j}` })).map(
                    (item) => (
                      <Skeleton key={item.id} className="h-5 w-12 rounded-full" />
                    ),
                  )}
                </div>
              </CardContent>
            </Card>
          ),
        )}
      </div>

      {/* Load more skeleton */}
      <div className="flex justify-center">
        <Skeleton className="h-10 w-[140px]" />
      </div>
    </div>
  );
}
