import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import type { Chatbot } from "./types";

interface ChatbotsState {
  chatbots: Chatbot[];
  selectedChatbot: Chatbot | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  setChatbots: (chatbots: Chatbot[]) => void;
  addChatbot: (chatbot: Chatbot) => void;
  updateChatbot: (id: string, updates: Partial<Chatbot>) => void;
  deleteChatbot: (id: string) => void;
  selectChatbot: (chatbot: Chatbot | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  // Computed
  getActiveChatbots: () => Chatbot[];
  getChatbotById: (id: string) => Chatbot | undefined;
  getChatbotsByModel: (model: Chatbot["model"]) => Chatbot[];
}

export const useChatbotsStore = create<ChatbotsState>()(
  devtools(
    persist(
      (set, get) => ({
        chatbots: [],
        selectedChatbot: null,
        isLoading: false,
        error: null,

        setChatbots: (chatbots) => set({ chatbots }),

        addChatbot: (chatbot) => set((state) => ({ chatbots: [...state.chatbots, chatbot] })),

        updateChatbot: (id, updates) =>
          set((state) => ({
            chatbots: state.chatbots.map((bot) => (bot.id === id ? { ...bot, ...updates } : bot)),
            selectedChatbot:
              state.selectedChatbot?.id === id
                ? { ...state.selectedChatbot, ...updates }
                : state.selectedChatbot,
          })),

        deleteChatbot: (id) =>
          set((state) => ({
            chatbots: state.chatbots.filter((bot) => bot.id !== id),
            selectedChatbot: state.selectedChatbot?.id === id ? null : state.selectedChatbot,
          })),

        selectChatbot: (chatbot) => set({ selectedChatbot: chatbot }),

        setLoading: (loading) => set({ isLoading: loading }),

        setError: (error) => set({ error }),

        getActiveChatbots: () => {
          const { chatbots } = get();
          return chatbots.filter((bot) => bot.status === "active");
        },

        getChatbotById: (id) => {
          const { chatbots } = get();
          return chatbots.find((bot) => bot.id === id);
        },

        getChatbotsByModel: (model) => {
          const { chatbots } = get();
          return chatbots.filter((bot) => bot.model === model);
        },
      }),
      {
        name: "chatbots-storage",
        partialize: (state) => ({
          selectedChatbot: state.selectedChatbot,
        }),
      },
    ),
  ),
);
