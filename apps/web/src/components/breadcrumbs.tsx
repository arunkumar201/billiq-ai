"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@billiq/ui/components/ui/breadcrumb";
import { cn } from "@billiq/ui/lib/utils";
import { ChevronRight, Home } from "lucide-react";
import { usePathname } from "next/navigation";
import { Fragment, useMemo } from "react";

// Map of route segments to display labels
const segmentLabels: Record<string, string> = {
  dashboard: "Dashboard",
  images: "Image Studio",
  videos: "Video Suite",
  voice: "Voice Studio",
  agents: "AI Agents",
  chatbots: "Chatbots",
  documents: "Documents",
  analytics: "Analytics",
  settings: "Settings",
  generate: "Generate",
  gallery: "Gallery",
  templates: "Templates",
  batch: "Batch Process",
  library: "Library",
  avatars: "AI Avatars",
  tts: "Text to Speech",
  clone: "Voice Cloning",
  projects: "Projects",
  create: "Build",
  list: "My Items",
  workflows: "Workflows",
  integrations: "Integrations",
  mcp: "MCP Integration",
  new: "New",
  vectors: "Vector Store",
  usage: "Usage",
  generations: "Generation Stats",
  costs: "Cost Breakdown",
  "api-keys": "API Keys",
  billing: "Billing",
  team: "Team",
  security: "Security",
};

function formatSegment(segment: string): string {
  return (
    segmentLabels[segment] || segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, " ")
  );
}

export function Breadcrumbs() {
  const pathname = usePathname();

  const breadcrumbs = useMemo(() => {
    const segments = pathname.split("/").filter(Boolean);

    // Skip 'dashboard' in breadcrumbs since we have Home
    const displaySegments = segments.slice(1);

    return displaySegments.map((segment, index) => {
      const href = `/${segments.slice(0, index + 2).join("/")}`;
      const label = formatSegment(segment);

      return {
        label,
        href,
        isLast: index === displaySegments.length - 1,
      };
    });
  }, [pathname]);

  return (
    <Breadcrumb>
      <BreadcrumbList className="flex-nowrap">
        {/* Home link with icon */}
        <BreadcrumbItem>
          <BreadcrumbLink
            href="/dashboard"
            className={cn(
              "group flex items-center gap-1.5 rounded-md px-2 py-1",
              "text-muted-foreground transition-all duration-200",
              "hover:bg-muted hover:text-foreground",
            )}
          >
            <Home
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-200",
                "group-hover:scale-110",
              )}
            />
            <span className="hidden sm:inline">Home</span>
          </BreadcrumbLink>
        </BreadcrumbItem>

        {breadcrumbs.map((breadcrumb) => (
          <Fragment key={breadcrumb.href}>
            <BreadcrumbSeparator>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/50" />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              {!breadcrumb.isLast ? (
                <BreadcrumbLink
                  href={breadcrumb.href}
                  className={cn(
                    "rounded-md px-2 py-1",
                    "text-muted-foreground transition-all duration-200",
                    "hover:bg-muted hover:text-foreground",
                  )}
                >
                  {breadcrumb.label}
                </BreadcrumbLink>
              ) : (
                <span
                  className={cn(
                    "rounded-md px-2 py-1",
                    "font-medium text-foreground",
                    "bg-primary/5",
                  )}
                >
                  {breadcrumb.label}
                </span>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
