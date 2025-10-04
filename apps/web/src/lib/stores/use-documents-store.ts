import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import type { Document, VectorEmbedding } from "./types";

interface DocumentsState {
  documents: Document[];
  selectedDocument: Document | null;
  isLoading: boolean;
  error: string | null;
  filter: {
    status: Document["status"] | "all";
    type: Document["type"] | "all";
    chatbotId: string | null;
  };

  // Actions
  setDocuments: (documents: Document[]) => void;
  addDocument: (document: Document) => void;
  updateDocument: (id: string, updates: Partial<Document>) => void;
  deleteDocument: (id: string) => void;
  selectDocument: (document: Document | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setFilter: (filter: Partial<DocumentsState["filter"]>) => void;

  // Computed
  getFilteredDocuments: () => Document[];
  getDocumentsByStatus: (status: Document["status"]) => Document[];
  getTotalStorageUsed: () => number;
}

export const useDocumentsStore = create<DocumentsState>()(
  devtools(
    persist(
      (set, get) => ({
        documents: [],
        selectedDocument: null,
        isLoading: false,
        error: null,
        filter: {
          status: "all",
          type: "all",
          chatbotId: null,
        },

        setDocuments: (documents) => set({ documents }),

        addDocument: (document) => set((state) => ({ documents: [...state.documents, document] })),

        updateDocument: (id, updates) =>
          set((state) => ({
            documents: state.documents.map((doc) => (doc.id === id ? { ...doc, ...updates } : doc)),
          })),

        deleteDocument: (id) =>
          set((state) => ({
            documents: state.documents.filter((doc) => doc.id !== id),
            selectedDocument: state.selectedDocument?.id === id ? null : state.selectedDocument,
          })),

        selectDocument: (document) => set({ selectedDocument: document }),

        setLoading: (loading) => set({ isLoading: loading }),

        setError: (error) => set({ error }),

        setFilter: (filter) => set((state) => ({ filter: { ...state.filter, ...filter } })),

        getFilteredDocuments: () => {
          const { documents, filter } = get();
          return documents.filter((doc) => {
            if (filter.status !== "all" && doc.status !== filter.status) {
              return false;
            }
            if (filter.type !== "all" && doc.type !== filter.type) {
              return false;
            }
            if (filter.chatbotId && !doc.chatbotIds.includes(filter.chatbotId)) {
              return false;
            }
            return true;
          });
        },

        getDocumentsByStatus: (status) => {
          const { documents } = get();
          return documents.filter((doc) => doc.status === status);
        },

        getTotalStorageUsed: () => {
          const { documents } = get();
          return documents.reduce((total, doc) => total + doc.sizeInBytes, 0);
        },
      }),
      {
        name: "documents-storage",
        partialize: (state) => ({
          filter: state.filter,
        }),
      },
    ),
  ),
);
