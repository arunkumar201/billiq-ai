"use client";

import { useCommandStore } from "@/lib/stores/use-command-store";
import { useEffect } from "react";
import { CommandPalette } from "./command-palette";

interface CommandPaletteProviderProps {
  children: React.ReactNode;
}

export function CommandPaletteProvider({ children }: CommandPaletteProviderProps) {
  const toggle = useCommandStore((state) => state.toggle);
  const setOpen = useCommandStore((state) => state.setOpen);

  // Global keyboard shortcut for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd+K or Ctrl+K to toggle command palette
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        toggle();
        return;
      }

      // Escape to close (if open)
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggle, setOpen]);

  return (
    <>
      {children}
      <CommandPalette />
    </>
  );
}
