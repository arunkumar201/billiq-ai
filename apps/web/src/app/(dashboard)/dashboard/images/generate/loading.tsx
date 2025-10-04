import { Card, CardContent, CardHeader } from "@billiq/ui/components/ui/card";
import { Skeleton } from "@billiq/ui/components/ui/skeleton";

export default function GenerateImageLoading() {
  return (
    <div className="space-y-6">
      {/* Header skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-8 w-[200px]" />
        <Skeleton className="h-4 w-[350px]" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left panel - Form skeleton */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-[120px]" />
              <Skeleton className="h-4 w-[220px]" />
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Prompt textarea */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-[80px]" />
                <Skeleton className="h-32 w-full rounded-md" />
              </div>

              {/* Model selection */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-[60px]" />
                <Skeleton className="h-10 w-full rounded-md" />
              </div>

              {/* Style selection */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-[50px]" />
                <div className="grid grid-cols-3 gap-2">
                  {Array.from({ length: 6 }, (_, i) => ({ id: `style-${Date.now()}-${i}` })).map(
                    (item) => (
                      <Skeleton key={item.id} className="h-20 w-full rounded-md" />
                    ),
                  )}
                </div>
              </div>

              {/* Advanced settings */}
              <div className="space-y-4">
                <Skeleton className="h-4 w-[140px]" />
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[80px]" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[90px]" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                </div>
              </div>

              {/* Generate button */}
              <Skeleton className="h-10 w-full rounded-md" />
            </CardContent>
          </Card>
        </div>

        {/* Right panel - Preview skeleton */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-[100px]" />
              <Skeleton className="h-4 w-[180px]" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-80 w-full rounded-md" />
              <div className="mt-4 flex justify-between">
                <Skeleton className="h-9 w-24" />
                <Skeleton className="h-9 w-32" />
              </div>
            </CardContent>
          </Card>

          {/* Recent generations skeleton */}
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-[140px]" />
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {Array.from({ length: 4 }, (_, i) => ({ id: `recent-${Date.now()}-${i}` })).map(
                  (item) => (
                    <Skeleton key={item.id} className="aspect-square rounded-md" />
                  ),
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
