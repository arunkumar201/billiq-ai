"use client";

import type { NavItemConfig } from "@/config/navigation.config";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@billiq/ui/components/ui/collapsible";
import { Tooltip, TooltipContent, TooltipTrigger } from "@billiq/ui/components/ui/tooltip";
import { cn } from "@billiq/ui/lib/utils";
import { ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NavItem } from "./nav-item";

interface NavItemNestedProps {
  id: string;
  title: string;
  href: string;
  icon: LucideIcon;
  items: NavItemConfig[];
  badge?: string | number;
  isCollapsed?: boolean;
  defaultOpen?: boolean;
}

export function NavItemNested({
  id,
  title,
  href,
  icon: Icon,
  items,
  badge,
  isCollapsed = false,
  defaultOpen = false,
}: NavItemNestedProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(defaultOpen);

  // Check if parent or any child is active
  const isParentActive = pathname === href;
  const isChildActive = items.some(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  );
  const isActive = isParentActive || isChildActive;

  // Collapsed mode - show tooltip with submenu
  if (isCollapsed) {
    return (
      <Tooltip delayDuration={0}>
        <TooltipTrigger asChild>
          <Link
            href={href}
            className={cn(
              "group flex items-center justify-center rounded-lg p-2 text-sm font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              isActive
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            )}
            aria-current={isActive ? "page" : undefined}
          >
            <Icon
              className={cn(
                "h-5 w-5 shrink-0",
                isActive ? "text-primary" : "text-muted-foreground",
              )}
              aria-hidden="true"
            />
          </Link>
        </TooltipTrigger>
        <TooltipContent side="right" sideOffset={8} className="flex flex-col gap-1 p-2">
          <span className="mb-1 font-semibold">{title}</span>
          {items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors",
                "hover:bg-accent hover:text-accent-foreground",
                pathname === item.href && "bg-primary/10 text-primary",
              )}
            >
              <item.icon className="h-4 w-4" aria-hidden="true" />
              {item.title}
            </Link>
          ))}
        </TooltipContent>
      </Tooltip>
    );
  }

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <div className="relative">
        {/* Active indicator bar */}
        {isActive && (
          <div className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-gradient-to-b from-primary to-primary/70 shadow-sm shadow-primary/50" />
        )}

        <CollapsibleTrigger asChild>
          <button
            type="button"
            className={cn(
              "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
              "hover:bg-accent/50 cursor-pointer",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
              isActive && "bg-primary/10 text-primary font-semibold",
              !isActive && "text-muted-foreground hover:text-foreground",
            )}
            aria-expanded={isOpen}
            aria-controls={`nav-submenu-${id}`}
          >
            {/* Icon with background */}
            <div
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-200",
                isActive
                  ? "bg-primary/15 text-primary"
                  : "bg-muted/50 text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary",
              )}
            >
              <Icon className="h-4.5 w-4.5" aria-hidden="true" />
            </div>

            <span className="flex-1 truncate text-left">{title}</span>

            {badge && (
              <span
                className={cn(
                  "flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-semibold",
                  "transition-all duration-200",
                  isActive
                    ? "bg-primary/20 text-primary"
                    : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary",
                )}
              >
                {badge}
              </span>
            )}

            <ChevronRight
              className={cn(
                "h-4 w-4 shrink-0 transition-all duration-200",
                isOpen && "rotate-90",
                isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground",
              )}
              aria-hidden="true"
            />
          </button>
        </CollapsibleTrigger>
      </div>

      <CollapsibleContent className="overflow-hidden">
        <ul id={`nav-submenu-${id}`} className="mt-1 space-y-1 pl-4 pt-1">
          {items.map((item) => (
            <li key={item.id}>
              <NavItem
                id={item.id}
                title={item.title}
                href={item.href}
                icon={item.icon}
                badge={item.badge}
                isNested
              />
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}
