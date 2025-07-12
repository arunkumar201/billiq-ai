"use client";

import { ChevronDown, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { Button } from "@billiq/ui/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@billiq/ui/components/ui/tooltip";
import { cn } from "@billiq/ui/lib/utils";
import { useSidebar } from "@billiq/ui/sidebar";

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

export function NavMain({ items, level = 0 }: NavMainProps) {
  const { state } = useSidebar();
  const pathname = usePathname();
  const [openItems, setOpenItems] = React.useState<Record<string, boolean>>({});

  const toggleItem = (url: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [url]: !prev[url],
    }));
  };

  return (
    <div className="flex flex-col gap-1 px-2 py-2">
      {items.map((item) => {
        const isActive = pathname === item.url || pathname.startsWith(`${item.url}/`);
        const hasChildren = item.items && item.items.length > 0;
        const isOpen = openItems[item.url] ?? isActive;

        return (
          <div key={item.url} className="space-y-1">
            <div className="relative">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      asChild={!hasChildren}
                      variant="ghost"
                      className={cn(
                        "group relative flex w-full items-center justify-start gap-2 overflow-hidden rounded-md px-2 py-1.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-accent text-accent-foreground"
                          : "text-muted-foreground hover:bg-accent/50 hover:text-accent-foreground",
                        level > 0 && "pl-8",
                        state === "collapsed" && "justify-center px-0",
                      )}
                      onClick={hasChildren ? () => toggleItem(item.url) : undefined}
                    >
                      {!hasChildren ? (
                        <Link href={item.url} className="flex items-center gap-2">
                          <TooltipTrigger asChild>
                            <item.icon className="h-4 w-4 shrink-0" />
                          </TooltipTrigger>
                          {state === "expanded" && <span>{item.title}</span>}
                        </Link>
                      ) : (
                        <>
                          <TooltipTrigger asChild>
                            <item.icon className="h-4 w-4 shrink-0" />
                          </TooltipTrigger>
                          {state === "expanded" && (
                            <>
                              <span className="flex-1 truncate text-left">{item.title}</span>
                              {hasChildren && (
                                <ChevronDown
                                  className={cn(
                                    "ml-auto h-4 w-4 transition-transform",
                                    isOpen ? "rotate-180" : "",
                                  )}
                                />
                              )}
                            </>
                          )}
                        </>
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{item.title}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

            {hasChildren && state === "expanded" && isOpen && (
              <div className="ml-2 border-l pl-2">
                <NavMain items={item.items ?? []} level={level + 1} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
