"use client";

import { ChevronRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@billiq/ui/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@billiq/ui/components/ui/sidebar";
import { cn } from "@billiq/ui/lib/utils";

export interface NavItem {
  title: string;
  url: string;
  icon: LucideIcon;
  isActive?: boolean;
  items?: NavItem[];
}
interface NavMainProps {
  items: NavItem[];
  level?: number;
}

export function NavMain({ items }: NavMainProps) {
  const pathname = usePathname();

  return (
    <SidebarGroup>
      <SidebarMenu className="gap-1" role="navigation" aria-label="Main navigation">
        {items.map((item) => {
          const isActive = pathname === item.url || pathname.startsWith(`${item.url}/`);
          const hasChildren = item.items && item.items.length > 0;
          const isChildActive =
            hasChildren &&
            item.items?.some(
              (child) => pathname === child.url || pathname.startsWith(`${child.url}/`),
            );

          if (!hasChildren) {
            return (
              <SidebarMenuItem key={item.url}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  tooltip={item.title}
                  className={cn(
                    "relative h-11 px-3 rounded-xl transition-all duration-300 group",
                    "hover:bg-gradient-to-r hover:from-sidebar-accent/80 hover:to-sidebar-accent/60",
                    "hover:shadow-sm hover:scale-[1.02] hover:border-sidebar-accent/20",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    isActive
                      ? [
                          "bg-gradient-to-r from-primary/15 via-primary/10 to-primary/5",
                          "text-primary shadow-md border border-primary/20 font-semibold",
                          "shadow-primary/10",
                        ]
                      : "border border-transparent",
                  )}
                >
                  <Link
                    href={item.url}
                    className="flex items-center gap-3 w-full"
                    aria-current={isActive ? "page" : undefined}
                    aria-label={`Navigate to ${item.title}`}
                  >
                    <div
                      className={cn(
                        "relative p-1.5 rounded-lg transition-all duration-300",
                        isActive ? "bg-primary/15 shadow-sm" : "group-hover:bg-sidebar-accent/30",
                      )}
                    >
                      <item.icon
                        className={cn(
                          "h-4 w-4 shrink-0 transition-all duration-300",
                          isActive
                            ? "text-primary drop-shadow-sm"
                            : "text-sidebar-foreground/70 group-hover:text-sidebar-accent-foreground",
                        )}
                        aria-hidden="true"
                      />
                    </div>
                    <span
                      className={cn(
                        "flex-1 truncate transition-colors duration-300",
                        isActive ? "text-primary" : "group-hover:text-sidebar-accent-foreground",
                      )}
                    >
                      {item.title}
                    </span>
                    {isActive && (
                      <div
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-primary via-primary/80 to-primary rounded-r-full shadow-sm"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          }

          return (
            <Collapsible
              key={item.url}
              defaultOpen={isActive || isChildActive}
              className="group/collapsible"
            >
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton
                    tooltip={item.title}
                    className={cn(
                      "relative h-11 px-3 rounded-xl transition-all duration-300 group",
                      "hover:bg-gradient-to-r hover:from-sidebar-accent/80 hover:to-sidebar-accent/60",
                      "hover:shadow-sm hover:scale-[1.02] hover:border-sidebar-accent/20",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      isActive || isChildActive
                        ? [
                            "bg-gradient-to-r from-primary/15 via-primary/10 to-primary/5",
                            "text-primary shadow-md border border-primary/20 font-semibold",
                            "shadow-primary/10",
                          ]
                        : "border border-transparent",
                    )}
                    aria-expanded={isActive || isChildActive ? "true" : "false"}
                    aria-label={`Toggle ${item.title} submenu`}
                    role="button"
                  >
                    <div
                      className={cn(
                        "relative p-1.5 rounded-lg transition-all duration-300",
                        isActive || isChildActive
                          ? "bg-primary/15 shadow-sm"
                          : "group-hover:bg-sidebar-accent/30",
                      )}
                    >
                      <item.icon
                        className={cn(
                          "h-4 w-4 shrink-0 transition-all duration-300",
                          isActive || isChildActive
                            ? "text-primary drop-shadow-sm"
                            : "text-sidebar-foreground/70 group-hover:text-sidebar-accent-foreground",
                        )}
                        aria-hidden="true"
                      />
                    </div>
                    <span
                      className={cn(
                        "flex-1 truncate transition-colors duration-300",
                        isActive || isChildActive
                          ? "text-primary"
                          : "group-hover:text-sidebar-accent-foreground",
                      )}
                    >
                      {item.title}
                    </span>
                    <ChevronRight
                      className={cn(
                        "ml-auto h-4 w-4 shrink-0 transition-all duration-300",
                        "group-data-[state=open]/collapsible:rotate-90",
                        isActive || isChildActive
                          ? "text-primary/70"
                          : "text-sidebar-foreground/50 group-hover:text-sidebar-accent-foreground/70",
                      )}
                      aria-hidden="true"
                    />
                    {(isActive || isChildActive) && (
                      <div
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-primary via-primary/80 to-primary rounded-r-full shadow-sm"
                        aria-hidden="true"
                      />
                    )}
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub role="menu" aria-label={`${item.title} submenu`}>
                    {item.items?.map((subItem) => {
                      const isSubActive =
                        pathname === subItem.url || pathname.startsWith(`${subItem.url}/`);
                      return (
                        <SidebarMenuSubItem key={subItem.url}>
                          <SidebarMenuSubButton
                            asChild
                            isActive={isSubActive}
                            className={cn(
                              "h-9 px-3 rounded-md transition-all duration-200",
                              "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-1 focus-visible:ring-offset-background",
                              isSubActive &&
                                "bg-sidebar-accent text-sidebar-accent-foreground font-medium",
                            )}
                          >
                            <Link
                              href={subItem.url}
                              className="flex items-center gap-3 w-full"
                              role="menuitem"
                              aria-current={isSubActive ? "page" : undefined}
                              aria-label={`Navigate to ${subItem.title}`}
                            >
                              <subItem.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span className="flex-1 truncate">{subItem.title}</span>
                              {isSubActive && (
                                <div
                                  className="h-1.5 w-1.5 bg-sidebar-accent-foreground rounded-full"
                                  aria-hidden="true"
                                />
                              )}
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      );
                    })}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
