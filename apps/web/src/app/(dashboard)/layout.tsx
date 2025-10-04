import { AppSidebar } from "@/components/app-sidebar";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { auth } from "@/lib/auth";
import { Separator } from "@billiq/ui/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@billiq/ui/components/ui/sidebar";
import { headers } from "next/headers";
import type React from "react";

export const metadata = {
  title: {
    default: "Dashboard | BilliqAI",
    template: "%s | BilliqAI Dashboard",
  },
  description:
    "AI Generation Studio - Create images, videos, voice content, and AI agents in one platform",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Note: Auth is handled by middleware, this is just for getting user data
  const _session = await auth.api.getSession({
    headers: await headers(),
  });

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:h-4" />
            <Breadcrumbs />
          </div>
          <div className="flex items-center gap-2 m-4">
            <ThemeToggle className="h-8 w-8 cursor-pointer" />
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 pt-0">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
