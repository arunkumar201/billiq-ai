import { Card, CardContent, CardHeader } from "@billiq/ui/components/ui/card";
import { Skeleton } from "@billiq/ui/components/ui/skeleton";

export default function SettingsLoading() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-8 w-[160px]" />
        <Skeleton className="h-4 w-[350px]" />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => ({ id: `settings-card-${Date.now()}-${i}` })).map(
          (item) => (
            <Card key={item.id}>
              <CardHeader>
                <Skeleton className="h-12 w-12 rounded-lg" />
                <Skeleton className="mt-4 h-6 w-[120px]" />
                <Skeleton className="h-4 w-full" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-[100px]" />
              </CardContent>
            </Card>
          ),
        )}
      </div>
    </div>
  );
}
