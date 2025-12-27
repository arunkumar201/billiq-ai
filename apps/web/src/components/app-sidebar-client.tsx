"use client";

import { teamsConfig } from "@/config/navigation.config";
import { useSessionQuery } from "@/hooks/query/useSessionQuery";
import { ScrollArea } from "@billiq/ui/components/ui/scroll-area";
import { Sheet, SheetContent } from "@billiq/ui/components/ui/sheet";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  useSidebar,
} from "@billiq/ui/components/ui/sidebar";
import { cn } from "@billiq/ui/lib/utils";
import { RedirectType, redirect } from "next/navigation";
import { usePathname } from "next/navigation";
import type * as React from "react";
import { useCallback, useEffect, useRef } from "react";
import toast from "react-hot-toast";
import { NavUser } from "./nav-user";
import { SidebarNavContent } from "./navigation/sidebar-content";
import { TeamSwitcher } from "./team-switcher";

interface AppSidebarClientProps {
  initialData: {
    user: any;
    recentProjects: any[];
    favorites: any[];
  };
}

export function AppSidebarClient({ initialData }: AppSidebarClientProps) {
  const { data: userInfo, isPending } = useSessionQuery();
  const { open, setOpen, isMobile } = useSidebar();
  const pathname = usePathname();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isLoggingOutRef = useRef(false);

  // Close mobile sidebar on route change
  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    if (isMobile) {
      setOpen(false);
    }
  }, [pathname, isMobile, setOpen]);

  const handleSessionExpiry = useCallback(async () => {
    if (isLoggingOutRef.current) return;

    isLoggingOutRef.current = true;

    try {
      await toast.promise(
        new Promise<void>((resolve) => {
          setTimeout(() => {
            resolve();
          }, 1500);
        }),
        {
          loading: "Session expired. Logging out...",
          success: "Redirecting to sign in",
          error: "Error during logout",
        },
        {
          position: "top-center",
          duration: 2000,
        },
      );

      redirect("/auth/sign-in", RedirectType.replace);
    } catch (error) {
      console.error("Logout error:", error);
      redirect("/auth/sign-in", RedirectType.replace);
    }
  }, []);

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (userInfo?.data?.session) {
      isLoggingOutRef.current = false;
      return;
    }

    if (!isPending && !userInfo?.data?.session && !isLoggingOutRef.current) {
      timeoutRef.current = setTimeout(() => {
        handleSessionExpiry();
      }, 1000);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [userInfo?.data?.session, isPending, handleSessionExpiry]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const sidebarContent = (
    <>
      <SidebarHeader
        className={cn(
          "border-b border-sidebar-border/30 p-4",
          "backdrop-blur-sm bg-gradient-to-r from-sidebar/50 to-sidebar/30",
        )}
      >
        <TeamSwitcher teams={teamsConfig} />
      </SidebarHeader>
      <SidebarContent className="px-3 py-4">
        <ScrollArea className="h-full pr-3 sidebar-scrollbar">
          <SidebarNavContent />
        </ScrollArea>
      </SidebarContent>
      <SidebarFooter
        className={cn(
          "border-t border-sidebar-border/30 p-4",
          "backdrop-blur-sm bg-gradient-to-r from-sidebar/50 to-sidebar/30",
        )}
      >
        <NavUser />
      </SidebarFooter>
    </>
  );

  // Mobile: render as Sheet
  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="left"
          className={cn("w-[280px] p-0 border-r border-sidebar-border/50", "sidebar-glass")}
        >
          <div className="flex h-full flex-col">{sidebarContent}</div>
        </SheetContent>
      </Sheet>
    );
  }

  // Desktop: render as Sidebar
  return (
    <Sidebar
      collapsible="icon"
      className={cn(
        "border-r border-sidebar-border/50",
        "sidebar-glass",
        "transition-all duration-300 ease-in-out",
      )}
    >
      {sidebarContent}
      <SidebarRail />
    </Sidebar>
  );
}
