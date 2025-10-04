import { Card, CardContent, CardHeader } from "@billiq/ui/components/ui/card";
import { Skeleton } from "@billiq/ui/components/ui/skeleton";

export default function GalleryLoading() {
  return (
    <div className="space-y-6">
      {/* Header skeleton */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-[150px]" />
          <Skeleton className="h-4 w-[280px]" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-10 w-[100px]" />
          <Skeleton className="h-10 w-[120px]" />
        </div>
      </div>

      {/* Filters skeleton */}
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-[80px]" />
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-[60px]" />
              <Skeleton className="h-10 w-[140px]" />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-[80px]" />
              <Skeleton className="h-10 w-[120px]" />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-[50px]" />
              <Skeleton className="h-10 w-[100px]" />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-[70px]" />
              <Skeleton className="h-10 w-[160px]" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Gallery grid skeleton */}
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {Array.from({ length: 20 }, (_, i) => ({ id: `gallery-item-${Date.now()}-${i}` })).map(
          (item) => (
            <Card key={item.id} className="group overflow-hidden">
              <div className="relative">
                <Skeleton className="aspect-square w-full" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors">
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Skeleton className="h-8 w-8 rounded-md" />
                  </div>
                </div>
              </div>
              <CardContent className="p-3">
                <Skeleton className="h-4 w-full mb-2" />
                <div className="flex items-center justify-between text-xs">
                  <Skeleton className="h-3 w-[60px]" />
                  <Skeleton className="h-3 w-[80px]" />
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <Skeleton className="h-4 w-4 rounded-full" />
                  <Skeleton className="h-3 w-[100px]" />
                </div>
              </CardContent>
            </Card>
          ),
        )}
      </div>

      {/* Load more skeleton */}
      <div className="flex justify-center">
        <Skeleton className="h-10 w-[120px]" />
      </div>
    </div>
  );
}
