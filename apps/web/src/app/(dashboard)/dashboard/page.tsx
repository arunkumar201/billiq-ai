"use client";

import { authClient } from "@/lib/auth-client";
import { Button } from "@billiq/ui/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@billiq/ui/components/ui/card";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DashboardPage() {
  const session = authClient.useSession();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Redirect unauthenticated users to sign-in page
  // useEffect(() => {
  //   if (!session.isPending && !session.data?.user) {
  //     router.push('/auth/sign-in');
  //   }
  // }, [session.isPending, session.data, router]);

  // Handle sign out
  const handleSignOut = async () => {
    setIsLoading(true);
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            router.push("/auth/sign-in");
          },
        },
      });
    } catch (error) {
      console.error("Sign out error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Show loading state while session is pending
  if (session.isPending) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  // Show user info only if authenticated
  if (session.data?.user) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-gray-50 p-4 dark:bg-gray-900">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-center text-2xl font-bold">Welcome to Dashboard</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="rounded-lg bg-gray-100 p-4 dark:bg-gray-800">
                <p className="mb-1 text-sm font-medium text-gray-500 dark:text-gray-400">
                  Signed in as
                </p>
                <p className="text-base font-medium">{session.data.user.email}</p>
              </div>
              <Button
                onClick={handleSignOut}
                className="w-full transition-all duration-200"
                disabled={isLoading}
              >
                {isLoading ? "Processing..." : "Sign Out"}
                <LogOut className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // This should not be reached due to the useEffect redirect, but included as a fallback
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-gray-50 p-4 dark:bg-gray-900">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="text-center text-2xl font-bold">Access Denied</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center">
            Please{" "}
            <Button variant="link" onClick={() => router.push("/auth/sign-in")}>
              sign in
            </Button>{" "}
            to access the dashboard.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
