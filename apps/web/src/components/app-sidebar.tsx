"use client";

import {
  BarChart2,
  CreditCard,
  FilePlus2,
  FileSpreadsheet,
  FileText,
  Key,
  LayoutDashboard,
  LayoutGrid,
  LineChart,
  Settings2,
  UserPlus,
  Users,
  Users2,
  Wallet,
} from "lucide-react";
import type * as React from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@billiq/ui/components/ui/sidebar";
import { type NavItem, NavMain } from "./nav-main";
import { NavUser } from "./nav-user";
import { TeamSwitcher } from "./team-switcher";

// This is sample data.
const data = {
  user: {
    name: "John Doe",
    email: "john@example.com",
    avatar: "/avatars/default-avatar.png",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: LayoutGrid,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: BarChart2,
      plan: "Startup",
    },
  ],
  navMain: [
    {
      title: "Workflows",
      url: "/dashboard/workflows",
      icon: LayoutDashboard,
      isActive: true,
      items: [
        {
          title: "All Workflows",
          url: "/dashboard/workflows",
          icon: FileText,
        },
        {
          title: "Create New",
          url: "/dashboard/workflows/new",
          icon: FilePlus2,
        },
        {
          title: "Templates",
          url: "/dashboard/workflows/templates",
          icon: FileText,
        },
      ],
    },
    {
      title: "Chatbots",
      url: "/dashboard/chatbots",
      icon: Users,
      items: [
        {
          title: "All Chatbots",
          url: "/dashboard/chatbots",
          icon: Users2,
        },
        {
          title: "Create New",
          url: "/dashboard/chatbots/new",
          icon: UserPlus,
        },
        {
          title: "MCP Servers",
          url: "/dashboard/chatbots/mcp",
          icon: Settings2,
        },
      ],
    },
    {
      title: "Documents",
      url: "/dashboard/documents",
      icon: FileText,
      items: [
        {
          title: "All Documents",
          url: "/dashboard/documents",
          icon: FileSpreadsheet,
        },
        {
          title: "Upload New",
          url: "/dashboard/documents/new",
          icon: FilePlus2,
        },
        {
          title: "Vector Store",
          url: "/dashboard/documents/vectors",
          icon: FileText,
        },
      ],
    },
    {
      title: "Analytics",
      url: "/dashboard/analytics",
      icon: LineChart,
      items: [
        {
          title: "Usage",
          url: "/dashboard/analytics/usage",
          icon: LineChart,
        },
        {
          title: "Performance",
          url: "/dashboard/analytics/performance",
          icon: BarChart2,
        },
        {
          title: "Cost Analysis",
          url: "/dashboard/analytics/cost",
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
          title: "Billing",
          url: "/dashboard/settings/billing",
          icon: CreditCard,
        },
        {
          title: "Team",
          url: "/dashboard/settings/team",
          icon: Users,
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
  user: {
    name: string;
    email: string;
    avatar: string;
  };
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
