"use client";

import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { activeIndicatorVariants } from "@/lib/motion-variants";
import { Tooltip, TooltipContent, TooltipTrigger } from "@billiq/ui/components/ui/tooltip";
import { cn } from "@billiq/ui/lib/utils";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItemProps {
  id: string;
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string | number;
  isCollapsed?: boolean;
  isNested?: boolean;
  onClick?: () => void;
}

export function NavItem({
  id,
  title,
  href,
  icon: Icon,
  badge,
  isCollapsed = false,
  isNested = false,
  onClick,
}: NavItemProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  // Check if this item is active
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  const content = (
    <div className="relative">
      <Link
        href={href}
        onClick={onClick}
        className={cn(
          // Base styles
          "nav-item-modern group relative flex items-center rounded-xl transition-all duration-200",
          "text-sm font-medium",
          !isCollapsed && "gap-3 px-3 py-2.5",
          // Focus styles
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
          // Nested item styles
          isNested && !isCollapsed && "ml-1 border-l-2 border-muted/30 rounded-l-none pl-4",
          // Collapsed mode - minimal padding
          isCollapsed && "justify-center px-2 py-2 gap-0",
          // Active state
          isActive && !isNested && "nav-item-active text-primary",
          isActive && isNested && "border-l-primary/50 bg-primary/5 text-primary font-semibold",
          // Default state
          !isActive && "text-muted-foreground hover:text-foreground",
          !isActive && isNested && "hover:border-l-primary/30 hover:bg-accent/50",
        )}
        aria-current={isActive ? "page" : undefined}
      >
        {/* Active indicator bar with gradient */}
        {isActive && !isCollapsed && !isNested && (
          <motion.div
            layoutId={`nav-indicator-${id}`}
            variants={!prefersReducedMotion ? activeIndicatorVariants : undefined}
            initial="hidden"
            animate="visible"
            className="nav-indicator"
          />
        )}

        {/* Icon with hover animation */}
        <div
          className={cn(
            "flex shrink-0 items-center justify-center transition-all duration-200",
            // Size variations
            !isNested && !isCollapsed && "h-8 w-8 rounded-lg",
            isNested && "h-6 w-6 rounded-lg",
            isCollapsed && "h-10 w-10 rounded-xl",
            // Active and hover states for non-nested items
            isActive && !isNested && !isCollapsed && "bg-primary/15 text-primary",
            isActive && isCollapsed && "bg-primary/10 text-primary",
            !isActive &&
              !isNested &&
              !isCollapsed &&
              "bg-muted/50 text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary",
            !isActive &&
              isCollapsed &&
              "text-muted-foreground group-hover:bg-accent/50 group-hover:text-foreground",
            // Nested items have no background
            isNested && "bg-transparent",
          )}
        >
          <Icon
            className={cn(
              "transition-transform duration-200",
              !isNested && !isCollapsed && "h-4.5 w-4.5",
              isNested && "h-4 w-4",
              isCollapsed && "h-5 w-5",
              !isCollapsed && !isNested && "group-hover:scale-110",
            )}
            aria-hidden="true"
          />
        </div>

        {/* Label with gradient on hover */}
        {!isCollapsed && (
          <span
            className={cn(
              "flex-1 truncate transition-colors duration-200",
              isActive && "font-semibold",
            )}
          >
            {title}
          </span>
        )}

        {/* Badge with modern styling */}
        {badge && !isCollapsed && (
          <span
            className={cn(
              "ml-auto flex h-5 min-w-5 items-center justify-center rounded-full px-1.5",
              "text-[10px] font-semibold tracking-wide",
              "transition-all duration-200",
              isActive
                ? "bg-primary/20 text-primary"
                : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary",
            )}
          >
            {badge}
          </span>
        )}
      </Link>
    </div>
  );

  // Show tooltip when collapsed
  if (isCollapsed) {
    return (
      <Tooltip delayDuration={0}>
        <TooltipTrigger asChild>{content}</TooltipTrigger>
        <TooltipContent
          side="right"
          sideOffset={12}
          className="tooltip-modern flex items-center gap-2 rounded-lg px-3 py-2 font-medium"
        >
          <span>{title}</span>
          {badge && (
            <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
              {badge}
            </span>
          )}
        </TooltipContent>
      </Tooltip>
    );
  }

  return content;
}
