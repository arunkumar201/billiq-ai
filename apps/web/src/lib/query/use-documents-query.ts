import { deleteDocument, getDocument, getDocuments, uploadDocument } from "@/actions/documents";
import type { Document } from "@/lib/stores/types";
import { useDocumentsStore } from "@/lib/stores/use-documents-store";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

// Query keys
export const documentsKeys = {
  all: ["documents"] as const,
  lists: () => [...documentsKeys.all, "list"] as const,
  list: (filters: Record<string, unknown>) => [...documentsKeys.lists(), filters] as const,
  details: () => [...documentsKeys.all, "detail"] as const,
  detail: (id: string) => [...documentsKeys.details(), id] as const,
};

// Fetch all documents
export function useDocuments() {
  const setDocuments = useDocumentsStore((state) => state.setDocuments);
  const setLoading = useDocumentsStore((state) => state.setLoading);
  const setError = useDocumentsStore((state) => state.setError);

  return useQuery({
    queryKey: documentsKeys.lists(),
    queryFn: async () => {
      setLoading(true);
      try {
        const documents = await getDocuments();
        setDocuments(documents);
        setError(null);
        return documents;
      } catch (error) {
        const message = error instanceof Error ? error.message : "Failed to fetch documents";
        setError(message);
        throw error;
      } finally {
        setLoading(false);
      }
    },
  });
}

// Fetch single document
export function useDocument(id: string) {
  return useQuery({
    queryKey: documentsKeys.detail(id),
    queryFn: () => getDocument(id),
    enabled: !!id,
  });
}

// Upload document mutation
export function useUploadDocument() {
  const queryClient = useQueryClient();
  const addDocument = useDocumentsStore((state) => state.addDocument);

  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      return uploadDocument(formData);
    },
    onSuccess: (document) => {
      queryClient.invalidateQueries({ queryKey: documentsKeys.lists() });
      addDocument(document);
      toast.success(`Document "${document.name}" uploaded successfully`);
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : "Failed to upload document");
    },
  });
}

// Delete document mutation
export function useDeleteDocument() {
  const queryClient = useQueryClient();
  const deleteDocumentFromStore = useDocumentsStore((state) => state.deleteDocument);

  return useMutation({
    mutationFn: deleteDocument,
    onSuccess: (_, documentId) => {
      queryClient.invalidateQueries({ queryKey: documentsKeys.lists() });
      deleteDocumentFromStore(documentId);
      toast.success("Document deleted successfully");
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : "Failed to delete document");
    },
  });
}

// Process document mutation
export function useProcessDocument() {
  const queryClient = useQueryClient();
  const updateDocument = useDocumentsStore((state) => state.updateDocument);

  return useMutation({
    mutationFn: async (documentId: string) => {
      // This would trigger the document processing pipeline
      // Including chunking, vector embedding generation, and storage
      const response = await fetch(`/api/documents/${documentId}/process`, {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Failed to process document");
      }

      return response.json();
    },
    onMutate: async (documentId) => {
      // Optimistic update
      updateDocument(documentId, { status: "processing" });
    },
    onSuccess: (document) => {
      queryClient.invalidateQueries({ queryKey: documentsKeys.detail(document.id) });
      updateDocument(document.id, document);
      toast.success("Document processed successfully");
    },
    onError: (error, documentId) => {
      updateDocument(documentId, { status: "failed" });
      toast.error(error instanceof Error ? error.message : "Failed to process document");
    },
  });
}
