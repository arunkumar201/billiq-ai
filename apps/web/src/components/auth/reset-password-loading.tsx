import { Card } from "@billiq/ui/card";
import { Skeleton } from "@billiq/ui/components/ui/skeleton";
import { cn } from "@billiq/ui/lib/utils";

interface ResetPasswordLoadingProps {
  className?: string;
}

export function ResetPasswordLoading({ className }: ResetPasswordLoadingProps) {
  return (
    <Card className={cn("w-full", className)}>
      <div className="px-6 py-8 sm:p-8">
        <div className="space-y-6">
          {/* Password field skeleton */}
          <div className="space-y-2">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-10 w-full" />
          </div>

          {/* Confirm password field skeleton */}
          <div className="space-y-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-10 w-full" />
          </div>

          {/* Button skeleton */}
          <Skeleton className="h-11 w-full" />
        </div>
      </div>
    </Card>
  );
}
