import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { AppSidebarClient } from "./app-sidebar-client";

// Server-side data fetching for sidebar
async function getSidebarData() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // In production, fetch user preferences, recent items, favorites, etc.
  return {
    user: session?.user || null,
    // Add more server-fetched data here
    recentProjects: [], // TODO: Fetch from API
    favorites: [], // TODO: Fetch from API
  };
}

export async function AppSidebarServer() {
  const data = await getSidebarData();

  return <AppSidebarClient initialData={data} />;
}
