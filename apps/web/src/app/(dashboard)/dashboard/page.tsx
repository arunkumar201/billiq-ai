import { auth } from "@/lib/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@billiq/ui/components/ui/card";
import { headers } from "next/headers";
import { RedirectType, redirect } from "next/navigation";
import { UserProfile } from "./components/user-profile";

export const metadata = {
  title: "Dashboard | BillIQ",
  description: "Your BillIQ dashboard and account overview",
};

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/auth/sign-in", RedirectType.replace);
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

            <UserProfile />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
