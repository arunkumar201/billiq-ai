import { Button } from "@billiq/ui/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@billiq/ui/components/ui/card";
import { FileQuestion } from "lucide-react";
import Link from "next/link";

export default function DashboardNotFound() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-gray-50 p-4 dark:bg-gray-900">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="text-center text-2xl font-bold flex items-center justify-center gap-2">
            <FileQuestion className="h-6 w-6 text-gray-500" />
            Page Not Found
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <p className="text-center text-gray-600 dark:text-gray-400">
              The page you are looking for doesn't exist or has been moved.
            </p>
            <div className="flex justify-center">
              <Button asChild>
                <Link href="/dashboard">Return to Dashboard</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
