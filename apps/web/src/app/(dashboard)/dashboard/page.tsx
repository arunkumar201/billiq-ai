import type { auth } from "@/lib/auth";
import { betterFetch } from "@better-fetch/fetch";
import { Card, CardContent, CardHeader, CardTitle } from "@billiq/ui/components/ui/card";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { UserProfile } from "./components/user-profile";

type Session = typeof auth.$Infer.Session;

export const metadata = {
  title: "Dashboard | BillIQ",
  description: "Your BillIQ dashboard and account overview",
};

export default async function DashboardPage() {
  // Server-side auth check
  const apiUrl = new URL(
    "/api/auth/get-session",
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  );

  const cookieStore = cookies();
  const { data: session } = await betterFetch<Session>(apiUrl.toString(), {
    headers: {
      cookie: cookieStore.toString(),
    },
  });

  // If no user is logged in, redirect to sign-in
  if (!session) {
    redirect("/auth/sign-in");
  }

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
              <p className="text-base font-medium">{session.user?.email}</p>
            </div>

            {/* Client component for sign out functionality */}
            <UserProfile />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
