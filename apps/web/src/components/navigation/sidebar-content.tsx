"use client";

import { coreNavigation, navigationSections, settingsNavigation } from "@/config/navigation.config";
import { Separator } from "@billiq/ui/components/ui/separator";
import { useSidebar } from "@billiq/ui/components/ui/sidebar";
import { TooltipProvider } from "@billiq/ui/components/ui/tooltip";
import { NavItem } from "./nav-item";
import { NavItemNested } from "./nav-item-nested";
import { NavSection } from "./nav-section";

export function SidebarNavContent() {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  return (
    <TooltipProvider delayDuration={0}>
      <nav className="flex flex-col gap-4" role="navigation" aria-label="Main navigation">
        {/* Core Navigation (Dashboard) */}
        <div className="space-y-1">
          {!isCollapsed && (
            <div className="px-3 py-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">
                Core
              </span>
            </div>
          )}
          <ul role="menu" className="space-y-1">
            {coreNavigation.map((item) => (
              <li key={item.id} role="menuitem">
                <NavItem
                  id={item.id}
                  title={item.title}
                  href={item.href}
                  icon={item.icon}
                  badge={item.badge}
                  isCollapsed={isCollapsed}
                />
              </li>
            ))}
          </ul>
        </div>

        {!isCollapsed && <Separator className="mx-3 w-auto" />}

        {/* Main Navigation Sections */}
        {navigationSections.map((section) => (
          <NavSection key={section.id} section={section} isCollapsed={isCollapsed} />
        ))}

        {!isCollapsed && <Separator className="mx-3 w-auto" />}

        {/* Settings Navigation */}
        <div className="space-y-1">
          {!isCollapsed && (
            <div className="px-3 py-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">
                System
              </span>
            </div>
          )}
          {settingsNavigation.items && settingsNavigation.items.length > 0 ? (
            <NavItemNested
              id={settingsNavigation.id}
              title={settingsNavigation.title}
              href={settingsNavigation.href}
              icon={settingsNavigation.icon}
              items={settingsNavigation.items}
              badge={settingsNavigation.badge}
              isCollapsed={isCollapsed}
            />
          ) : (
            <NavItem
              id={settingsNavigation.id}
              title={settingsNavigation.title}
              href={settingsNavigation.href}
              icon={settingsNavigation.icon}
              badge={settingsNavigation.badge}
              isCollapsed={isCollapsed}
            />
          )}
        </div>
      </nav>
    </TooltipProvider>
  );
}
