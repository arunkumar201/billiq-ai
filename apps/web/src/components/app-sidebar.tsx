"use client";

import { teamsConfig } from "@/config/navigation.config";
import { useSessionQuery } from "@/hooks/query/useSessionQuery";
import { ScrollArea } from "@billiq/ui/components/ui/scroll-area";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@billiq/ui/components/ui/sidebar";
import { RedirectType, redirect } from "next/navigation";
import type * as React from "react";
import { useCallback, useEffect, useRef } from "react";
import toast from "react-hot-toast";
import { NavUser } from "./nav-user";
import { SidebarNavContent } from "./navigation/sidebar-content";
import { TeamSwitcher } from "./team-switcher";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { data: userInfo, isPending } = useSessionQuery();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isLoggingOutRef = useRef(false);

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

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border/50 bg-sidebar" {...props}>
      <SidebarHeader className="border-b border-sidebar-border/50 p-3">
        <TeamSwitcher teams={teamsConfig} />
      </SidebarHeader>
      <SidebarContent className="px-2 py-3">
        <ScrollArea className="h-full">
          <SidebarNavContent />
        </ScrollArea>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border/50 p-3">
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
