import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface SidebarState {
  // Expanded state for collapsible sections
  expandedSections: Record<string, boolean>;

  // Sidebar collapsed (icon mode) state
  isCollapsed: boolean;

  // Mobile drawer state
  isMobileOpen: boolean;

  // Pinned/favorites (for dynamic section)
  pinnedItems: string[];

  // Actions
  toggleSection: (sectionId: string) => void;
  setExpanded: (sectionId: string, expanded: boolean) => void;
  expandAll: () => void;
  collapseAll: () => void;
  toggleCollapsed: () => void;
  setCollapsed: (collapsed: boolean) => void;
  setMobileOpen: (open: boolean) => void;
  toggleMobileOpen: () => void;
  addPinnedItem: (itemId: string) => void;
  removePinnedItem: (itemId: string) => void;
  togglePinnedItem: (itemId: string) => void;
  isPinned: (itemId: string) => boolean;
}

// Default expanded sections based on navigation config
const defaultExpandedSections: Record<string, boolean> = {
  create: true,
  automate: false,
  knowledge: false,
  insights: false,
  settings: false,
};

export const useSidebarStore = create<SidebarState>()(
  devtools(
    persist(
      (set, get) => ({
        expandedSections: defaultExpandedSections,
        isCollapsed: false,
        isMobileOpen: false,
        pinnedItems: [],

        toggleSection: (sectionId: string) =>
          set(
            (state) => ({
              expandedSections: {
                ...state.expandedSections,
                [sectionId]: !state.expandedSections[sectionId],
              },
            }),
            false,
            "toggleSection",
          ),

        setExpanded: (sectionId: string, expanded: boolean) =>
          set(
            (state) => ({
              expandedSections: {
                ...state.expandedSections,
                [sectionId]: expanded,
              },
            }),
            false,
            "setExpanded",
          ),

        expandAll: () =>
          set(
            (state) => ({
              expandedSections: Object.keys(state.expandedSections).reduce(
                (acc, key) => {
                  acc[key] = true;
                  return acc;
                },
                {} as Record<string, boolean>,
              ),
            }),
            false,
            "expandAll",
          ),

        collapseAll: () =>
          set(
            (state) => ({
              expandedSections: Object.keys(state.expandedSections).reduce(
                (acc, key) => {
                  acc[key] = false;
                  return acc;
                },
                {} as Record<string, boolean>,
              ),
            }),
            false,
            "collapseAll",
          ),

        toggleCollapsed: () =>
          set((state) => ({ isCollapsed: !state.isCollapsed }), false, "toggleCollapsed"),

        setCollapsed: (collapsed: boolean) =>
          set({ isCollapsed: collapsed }, false, "setCollapsed"),

        setMobileOpen: (open: boolean) => set({ isMobileOpen: open }, false, "setMobileOpen"),

        toggleMobileOpen: () =>
          set((state) => ({ isMobileOpen: !state.isMobileOpen }), false, "toggleMobileOpen"),

        addPinnedItem: (itemId: string) =>
          set(
            (state) => ({
              pinnedItems: state.pinnedItems.includes(itemId)
                ? state.pinnedItems
                : [...state.pinnedItems, itemId],
            }),
            false,
            "addPinnedItem",
          ),

        removePinnedItem: (itemId: string) =>
          set(
            (state) => ({
              pinnedItems: state.pinnedItems.filter((id) => id !== itemId),
            }),
            false,
            "removePinnedItem",
          ),

        togglePinnedItem: (itemId: string) =>
          set(
            (state) => ({
              pinnedItems: state.pinnedItems.includes(itemId)
                ? state.pinnedItems.filter((id) => id !== itemId)
                : [...state.pinnedItems, itemId],
            }),
            false,
            "togglePinnedItem",
          ),

        isPinned: (itemId: string) => get().pinnedItems.includes(itemId),
      }),
      {
        name: "billiq-sidebar",
        partialize: (state) => ({
          expandedSections: state.expandedSections,
          isCollapsed: state.isCollapsed,
          pinnedItems: state.pinnedItems,
        }),
      },
    ),
    { name: "SidebarStore" },
  ),
);

// Selector hooks for optimized re-renders
export const useExpandedSections = () => useSidebarStore((state) => state.expandedSections);
export const useIsCollapsed = () => useSidebarStore((state) => state.isCollapsed);
export const useIsMobileOpen = () => useSidebarStore((state) => state.isMobileOpen);
export const usePinnedItems = () => useSidebarStore((state) => state.pinnedItems);
