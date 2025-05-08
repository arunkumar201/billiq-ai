import { Card } from "@billiq/ui/card";
import { Skeleton } from "@billiq/ui/components/ui/skeleton";
import { cn } from "@billiq/ui/lib/utils";

interface VerificationLoadingProps {
  className?: string;
}

export function VerificationLoading({ className }: VerificationLoadingProps) {
  return (
    <Card className={cn("w-full", className)}>
      <div className="px-6 py-8 sm:p-8">
        <div className="space-y-6 text-center">
          {/* Icon skeleton */}
          <div className="mx-auto">
            <Skeleton className="h-12 w-12 rounded-full" />
          </div>

          {/* Content skeleton */}
          <div className="space-y-2">
            <Skeleton className="mx-auto h-8 w-3/4" />
            <Skeleton className="mx-auto h-4 w-2/3" />
          </div>

          {/* Message skeleton */}
          <div className="space-y-2">
            <Skeleton className="mx-auto h-4 w-5/6" />
            <Skeleton className="mx-auto h-4 w-4/6" />
          </div>

          {/* Action button skeleton */}
          <Skeleton className="mx-auto h-10 w-40" />
        </div>
      </div>
    </Card>
  );
}
