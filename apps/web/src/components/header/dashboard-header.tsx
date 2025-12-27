"use client";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { UserDropdown } from "@/components/user/user-dropdown";
import { Separator } from "@billiq/ui/components/ui/separator";
import { SidebarTrigger } from "@billiq/ui/components/ui/sidebar";
import { cn } from "@billiq/ui/lib/utils";
import { HeaderSearchTrigger } from "./header-search-trigger";

interface DashboardHeaderProps {
  className?: string;
}

export function DashboardHeader({ className }: DashboardHeaderProps) {
  return (
    <header
      className={cn(
        // Base layout
        "header-glass sticky top-0 z-50",
        "flex h-16 shrink-0 items-center justify-between gap-4",
        // Enhanced styling
        "border-b shadow-sm",
        // Responsive height
        "transition-all duration-200 ease-out",
        "group-has-data-[collapsible=icon]/sidebar-wrapper:h-14",
        className,
      )}
    >
      {/* Left side - sidebar trigger + breadcrumbs */}
      <div className="flex items-center gap-3 px-6">
        <SidebarTrigger
          className={cn(
            "h-9 w-9 rounded-xl",
            "bg-muted/50 hover:bg-primary/10 hover:text-primary",
            "transition-all duration-200",
            "hover:scale-105 active:scale-95",
            "border border-transparent hover:border-primary/20",
          )}
          aria-label="Toggle sidebar"
        />
        <Separator orientation="vertical" className="h-6 bg-border/40" />
        <Breadcrumbs />
      </div>

      {/* Right side - search + actions + user */}
      <div className="flex items-center gap-2 px-6">
        <HeaderSearchTrigger />

        <ThemeToggle
          className={cn(
            "h-9 w-9 rounded-xl",
            "bg-muted/50 hover:bg-primary/10 hover:text-primary",
            "transition-all duration-200",
            "hover:scale-105 active:scale-95",
            "border border-transparent hover:border-primary/20",
          )}
        />

        <Separator orientation="vertical" className="mx-2 h-6 bg-border/40" />

        <UserDropdown />
      </div>
    </header>
  );
}
