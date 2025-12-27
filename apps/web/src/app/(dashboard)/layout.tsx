import { AppSidebarServer } from "@/components/app-sidebar-server";
import { CommandPaletteProvider } from "@/components/command-palette";
import { DashboardHeader } from "@/components/header/dashboard-header";
import { auth } from "@/lib/auth";
import { SidebarInset, SidebarProvider } from "@billiq/ui/components/ui/sidebar";
import { TooltipProvider } from "@billiq/ui/components/ui/tooltip";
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
    <TooltipProvider delayDuration={0}>
      <CommandPaletteProvider>
        <SidebarProvider>
          <AppSidebarServer />
          <SidebarInset className="flex flex-col overflow-hidden">
            <DashboardHeader />
            <div className="flex-1 overflow-auto">
              <main className="flex flex-col gap-6 p-4 pt-6 md:gap-8 md:p-6 md:pt-8 lg:p-8">
                {children}
              </main>
            </div>
          </SidebarInset>
        </SidebarProvider>
      </CommandPaletteProvider>
    </TooltipProvider>
  );
}
