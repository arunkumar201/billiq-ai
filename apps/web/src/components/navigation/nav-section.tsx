"use client";

import type { NavSectionConfig } from "@/config/navigation.config";
import { useSidebarStore } from "@/lib/stores/use-sidebar-store";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@billiq/ui/components/ui/collapsible";
import { cn } from "@billiq/ui/lib/utils";
import { ChevronDown } from "lucide-react";
import { NavItem } from "./nav-item";
import { NavItemNested } from "./nav-item-nested";

interface NavSectionProps {
  section: NavSectionConfig;
  isCollapsed?: boolean;
}

export function NavSection({ section, isCollapsed = false }: NavSectionProps) {
  const { expandedSections, toggleSection } = useSidebarStore();

  const isOpen = expandedSections[section.id] ?? section.defaultOpen;

  const handleToggle = () => {
    toggleSection(section.id);
  };

  // When collapsed, don't show section headers, just items
  if (isCollapsed) {
    return (
      <div className="space-y-1">
        {section.items.map((item) =>
          item.items && item.items.length > 0 ? (
            <NavItemNested
              key={item.id}
              id={item.id}
              title={item.title}
              href={item.href}
              icon={item.icon}
              items={item.items}
              badge={item.badge}
              isCollapsed
            />
          ) : (
            <NavItem
              key={item.id}
              id={item.id}
              title={item.title}
              href={item.href}
              icon={item.icon}
              badge={item.badge}
              isCollapsed
            />
          ),
        )}
      </div>
    );
  }

  // Non-collapsible section (like Core)
  if (!section.collapsible) {
    return (
      <div className="space-y-1">
        <div className="px-3 py-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">
            {section.title}
          </span>
        </div>
        <ul role="menu" className="space-y-1">
          {section.items.map((item) => (
            <li key={item.id} role="menuitem">
              {item.items && item.items.length > 0 ? (
                <NavItemNested
                  id={item.id}
                  title={item.title}
                  href={item.href}
                  icon={item.icon}
                  items={item.items}
                  badge={item.badge}
                />
              ) : (
                <NavItem
                  id={item.id}
                  title={item.title}
                  href={item.href}
                  icon={item.icon}
                  badge={item.badge}
                />
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // Collapsible section
  return (
    <Collapsible open={isOpen} onOpenChange={handleToggle}>
      <div className="space-y-1">
        <CollapsibleTrigger asChild>
          <button
            type="button"
            className={cn(
              "group flex w-full items-center justify-between px-3 py-2 text-left rounded-md",
              "hover:bg-accent/50 transition-colors cursor-pointer",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            )}
            aria-expanded={isOpen}
            aria-controls={`section-${section.id}`}
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70 group-hover:text-muted-foreground transition-colors">
              {section.title}
            </span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 text-muted-foreground/50 transition-all group-hover:text-muted-foreground",
                isOpen && "rotate-180",
              )}
              aria-hidden="true"
            />
          </button>
        </CollapsibleTrigger>

        <CollapsibleContent className="overflow-hidden">
          <ul id={`section-${section.id}`} className="space-y-1 pt-1">
            {section.items.map((item) => (
              <li key={item.id}>
                {item.items && item.items.length > 0 ? (
                  <NavItemNested
                    id={item.id}
                    title={item.title}
                    href={item.href}
                    icon={item.icon}
                    items={item.items}
                    badge={item.badge}
                  />
                ) : (
                  <NavItem
                    id={item.id}
                    title={item.title}
                    href={item.href}
                    icon={item.icon}
                    badge={item.badge}
                  />
                )}
              </li>
            ))}
          </ul>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}
