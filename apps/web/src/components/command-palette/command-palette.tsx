"use client";

import { getAllNavItems, quickActions } from "@/config/navigation.config";
import { useCommandStore } from "@/lib/stores/use-command-store";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@billiq/ui/components/ui/command";
import { cn } from "@billiq/ui/lib/utils";
import {
  ArrowRight,
  Bot,
  FileText,
  Image,
  LayoutDashboard,
  Mic,
  Search,
  Settings,
  Sparkles,
  Video,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useMemo } from "react";

export function CommandPalette() {
  const router = useRouter();
  const { isOpen, setOpen, query, setQuery, addRecentSearch } = useCommandStore();

  // Get all navigation items for search
  const allNavItems = useMemo(() => getAllNavItems(), []);

  // Filter items based on query
  const filteredItems = useMemo(() => {
    if (!query.trim()) {
      return allNavItems.slice(0, 8);
    }

    const lowerQuery = query.toLowerCase();
    return allNavItems.filter((item) => {
      const titleMatch = item.title.toLowerCase().includes(lowerQuery);
      const keywordMatch = item.keywords?.some((kw) => kw.toLowerCase().includes(lowerQuery));
      return titleMatch || keywordMatch;
    });
  }, [allNavItems, query]);

  // Handle item selection
  const handleSelect = useCallback(
    (href: string, title: string) => {
      if (query.trim()) {
        addRecentSearch(query);
      }
      setOpen(false);
      setQuery("");
      router.push(href);
    },
    [router, setOpen, setQuery, query, addRecentSearch],
  );

  // Handle dialog open state change
  const handleOpenChange = useCallback(
    (open: boolean) => {
      setOpen(open);
      if (!open) {
        setQuery("");
      }
    },
    [setOpen, setQuery],
  );

  // Get icon component for an item
  const getItemIcon = useCallback((iconName: string) => {
    const icons: Record<string, React.ElementType> = {
      LayoutDashboard,
      Image,
      Video,
      Mic,
      Bot,
      FileText,
      Settings,
      Sparkles,
      Search,
    };
    return icons[iconName] || ArrowRight;
  }, []);

  return (
    <CommandDialog open={isOpen} onOpenChange={handleOpenChange}>
      <CommandInput
        placeholder="Search pages, actions, or content..."
        value={query}
        onValueChange={setQuery}
      />
      <CommandList>
        <CommandEmpty>
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <Search className="mb-2 h-8 w-8 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">No results found for "{query}"</p>
            <p className="mt-1 text-xs text-muted-foreground/70">
              Try searching for pages or features
            </p>
          </div>
        </CommandEmpty>

        {/* Quick Actions - show when no query */}
        {!query.trim() && (
          <>
            <CommandGroup heading="Quick Actions">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <CommandItem
                    key={action.id}
                    value={`${action.title} ${action.keywords?.join(" ") || ""}`}
                    onSelect={() => handleSelect(action.href, action.title)}
                    className="flex items-center gap-3 px-3 py-2.5"
                  >
                    <div
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-lg",
                        "bg-primary/10 text-primary",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-medium">{action.title}</span>
                    </div>
                    <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
                  </CommandItem>
                );
              })}
            </CommandGroup>
            <CommandSeparator />
          </>
        )}

        {/* Navigation - Pages */}
        <CommandGroup heading={query.trim() ? "Results" : "Pages"}>
          {filteredItems.map((item) => {
            const Icon = item.icon;
            return (
              <CommandItem
                key={item.id}
                value={`${item.title} ${item.keywords?.join(" ") || ""}`}
                onSelect={() => handleSelect(item.href, item.title)}
                className="flex items-center gap-3 px-3 py-2.5"
              >
                <Icon className="h-4 w-4 text-muted-foreground" />
                <span>{item.title}</span>
                <span className="ml-auto text-xs text-muted-foreground">
                  {item.href.replace("/dashboard", "").replace(/\//g, " > ") || "Home"}
                </span>
              </CommandItem>
            );
          })}
        </CommandGroup>
      </CommandList>

      {/* Footer with keyboard shortcuts */}
      <div className="border-t px-3 py-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px]">↑↓</kbd>
              <span>Navigate</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px]">↵</kbd>
              <span>Select</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px]">esc</kbd>
              <span>Close</span>
            </span>
          </div>
        </div>
      </div>
    </CommandDialog>
  );
}
