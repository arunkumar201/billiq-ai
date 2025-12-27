"use client";

import { useCommandStore } from "@/lib/stores/use-command-store";
import { cn } from "@billiq/ui/lib/utils";
import { Command, Search } from "lucide-react";

interface HeaderSearchTriggerProps {
  className?: string;
}

export function HeaderSearchTrigger({ className }: HeaderSearchTriggerProps) {
  const setOpen = useCommandStore((state) => state.setOpen);

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className={cn(
        // Base styles
        "search-trigger-modern group relative flex items-center gap-2",
        "h-10 w-10 md:h-10 md:w-72 md:px-3",
        // Colors
        "text-muted-foreground",
        // Focus
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        // Transitions
        "transition-all duration-200",
        className,
      )}
      aria-label="Search (Ctrl+K or Cmd+K)"
    >
      {/* Search icon */}
      <Search
        className={cn(
          "h-4 w-4 shrink-0 transition-colors duration-200",
          "group-hover:text-foreground",
          "md:mr-0",
        )}
        aria-hidden="true"
      />

      {/* Placeholder text - hidden on mobile */}
      <span
        className={cn(
          "hidden flex-1 text-left text-sm transition-colors duration-200",
          "group-hover:text-foreground/70",
          "md:block",
        )}
      >
        Search pages...
      </span>

      {/* Keyboard shortcut - hidden on mobile */}
      <kbd
        className={cn(
          "pointer-events-none hidden select-none items-center gap-0.5",
          "rounded-md border border-border/50 bg-muted/50 px-1.5 py-0.5",
          "font-mono text-[10px] font-medium text-muted-foreground",
          "transition-all duration-200",
          "group-hover:border-border group-hover:bg-muted",
          "md:flex",
        )}
      >
        <Command className="h-3 w-3" aria-hidden="true" />
        <span>K</span>
      </kbd>
    </button>
  );
}
