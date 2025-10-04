"use client";

import {
  BarChart2,
  Bot,
  CreditCard,
  FilePlus2,
  FileSpreadsheet,
  FileText,
  Image,
  Key,
  LayoutDashboard,
  LayoutGrid,
  LineChart,
  Mic,
  Settings2,
  Shield,
  Sparkles,
  UserPlus,
  Users,
  Users2,
  Video,
  Wallet,
  Zap,
} from "lucide-react";
import type * as React from "react";

import { useSessionQuery } from "@/hooks/query/useSessionQuery";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@billiq/ui/components/ui/sidebar";
import { RedirectType, redirect } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import toast from "react-hot-toast";
import { type NavItem, NavMain } from "./nav-main";
import { NavUser } from "./nav-user";
import { TeamSwitcher } from "./team-switcher";

const data = {
  teams: [
    {
      name: "BilliqAI Studio",
      logo: LayoutGrid,
      plan: "Professional",
    },
    {
      name: "Personal Workspace",
      logo: BarChart2,
      plan: "Creator",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Image Studio",
      url: "/dashboard/images",
      icon: Image,
      items: [
        {
          title: "Generate Images",
          url: "/dashboard/images/generate",
          icon: Sparkles,
        },
        {
          title: "Gallery",
          url: "/dashboard/images/gallery",
          icon: Image,
        },
        {
          title: "Templates",
          url: "/dashboard/images/templates",
          icon: LayoutGrid,
        },
        {
          title: "Batch Process",
          url: "/dashboard/images/batch",
          icon: Zap,
        },
      ],
    },
    {
      title: "Video Suite",
      url: "/dashboard/videos",
      icon: Video,
      items: [
        {
          title: "Generate Video",
          url: "/dashboard/videos/generate",
          icon: Sparkles,
        },
        {
          title: "My Videos",
          url: "/dashboard/videos/library",
          icon: Video,
        },
        {
          title: "AI Avatars",
          url: "/dashboard/videos/avatars",
          icon: Users,
        },
        {
          title: "Templates",
          url: "/dashboard/videos/templates",
          icon: LayoutGrid,
        },
      ],
    },
    {
      title: "Voice Studio",
      url: "/dashboard/voice",
      icon: Mic,
      items: [
        {
          title: "Text to Speech",
          url: "/dashboard/voice/tts",
          icon: Mic,
        },
        {
          title: "Voice Cloning",
          url: "/dashboard/voice/clone",
          icon: Users,
        },
        {
          title: "My Voices",
          url: "/dashboard/voice/library",
          icon: Mic,
        },
        {
          title: "Audio Projects",
          url: "/dashboard/voice/projects",
          icon: FileText,
        },
      ],
    },
    {
      title: "AI Agents",
      url: "/dashboard/agents",
      icon: Bot,
      items: [
        {
          title: "Build Agent",
          url: "/dashboard/agents/create",
          icon: Sparkles,
        },
        {
          title: "My Agents",
          url: "/dashboard/agents/list",
          icon: Bot,
        },
        {
          title: "Workflows",
          url: "/dashboard/agents/workflows",
          icon: Zap,
        },
        {
          title: "Integrations",
          url: "/dashboard/agents/integrations",
          icon: Settings2,
        },
      ],
    },
    {
      title: "Analytics",
      url: "/dashboard/analytics",
      icon: LineChart,
      items: [
        {
          title: "Usage Overview",
          url: "/dashboard/analytics/usage",
          icon: LineChart,
        },
        {
          title: "Generation Stats",
          url: "/dashboard/analytics/generations",
          icon: BarChart2,
        },
        {
          title: "Cost Breakdown",
          url: "/dashboard/analytics/costs",
          icon: Wallet,
        },
      ],
    },
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: Settings2,
      items: [
        {
          title: "API Keys",
          url: "/dashboard/settings/api-keys",
          icon: Key,
        },
        {
          title: "Billing & Plans",
          url: "/dashboard/settings/billing",
          icon: CreditCard,
        },
        {
          title: "Team Members",
          url: "/dashboard/settings/team",
          icon: Users,
        },
        {
          title: "Security",
          url: "/dashboard/settings/security",
          icon: Shield,
        },
      ],
    },
  ],
} satisfies {
  navMain: NavItem[];
  teams: {
    name: string;
    logo: React.ElementType;
    plan: string;
  }[];
};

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
    <Sidebar collapsible="icon" className="border-r border-sidebar-border/50" {...props}>
      <SidebarHeader className="border-b border-sidebar-border/50 p-3">
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent className="px-2 py-2">
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border/50 p-3">
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
