import type { LucideIcon } from "lucide-react";

export interface NavItemProps {
  id: string;
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string | number;
  isActive?: boolean;
  isCollapsed?: boolean;
  onClick?: () => void;
}

export interface NavItemNestedProps {
  id: string;
  title: string;
  href: string;
  icon: LucideIcon;
  items: NavItemProps[];
  isActive?: boolean;
  isExpanded?: boolean;
  isCollapsed?: boolean;
  onToggle?: () => void;
}

export interface NavSectionProps {
  id: string;
  title: string;
  items: NavItemNestedProps[] | NavItemProps[];
  isCollapsible?: boolean;
  isExpanded?: boolean;
  isCollapsed?: boolean;
  onToggle?: () => void;
}

export interface DynamicNavItem {
  id: string;
  title: string;
  href: string;
  icon?: LucideIcon;
  type: "recent" | "favorite";
  timestamp?: Date;
}
