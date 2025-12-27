import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface CommandState {
  // Command palette open state
  isOpen: boolean;

  // Current search query
  query: string;

  // Recent searches (persisted)
  recentSearches: string[];

  // Actions
  setOpen: (open: boolean) => void;
  toggle: () => void;
  setQuery: (query: string) => void;
  clearQuery: () => void;
  addRecentSearch: (search: string) => void;
  clearRecentSearches: () => void;
}

const MAX_RECENT_SEARCHES = 5;

export const useCommandStore = create<CommandState>()(
  devtools(
    (set, get) => ({
      isOpen: false,
      query: "",
      recentSearches: [],

      setOpen: (open: boolean) =>
        set(
          {
            isOpen: open,
            // Clear query when closing
            query: open ? get().query : "",
          },
          false,
          "setOpen",
        ),

      toggle: () =>
        set(
          (state) => ({
            isOpen: !state.isOpen,
            query: state.isOpen ? "" : state.query,
          }),
          false,
          "toggle",
        ),

      setQuery: (query: string) => set({ query }, false, "setQuery"),

      clearQuery: () => set({ query: "" }, false, "clearQuery"),

      addRecentSearch: (search: string) =>
        set(
          (state) => {
            const trimmed = search.trim();
            if (!trimmed) return state;

            // Remove if already exists, then add to front
            const filtered = state.recentSearches.filter(
              (s) => s.toLowerCase() !== trimmed.toLowerCase(),
            );
            return {
              recentSearches: [trimmed, ...filtered].slice(0, MAX_RECENT_SEARCHES),
            };
          },
          false,
          "addRecentSearch",
        ),

      clearRecentSearches: () => set({ recentSearches: [] }, false, "clearRecentSearches"),
    }),
    { name: "CommandStore" },
  ),
);

// Selector hooks
export const useCommandOpen = () => useCommandStore((state) => state.isOpen);
export const useCommandQuery = () => useCommandStore((state) => state.query);
export const useRecentSearches = () => useCommandStore((state) => state.recentSearches);
