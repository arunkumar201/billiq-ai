"use server";

import type { Document } from "@/lib/stores/types";
import { revalidatePath } from "next/cache";
import { z } from "zod";
// Import your database client here
// import { db } from '@billiq/database';

// Validation schemas
const uploadDocumentSchema = z.object({
  name: z.string().min(1).max(255),
  type: z.enum(["pdf", "docx", "txt", "markdown", "csv"]),
  sizeInBytes: z.number().positive(),
});

const processDocumentSchema = z.object({
  documentId: z.string().uuid(),
  chunkSize: z.number().min(100).max(4000).default(1000),
  overlap: z.number().min(0).max(500).default(100),
});

// Server actions
export async function getDocuments(): Promise<Document[]> {
  try {
    // Replace with actual database query
    // const documents = await db.document.findMany({
    //   orderBy: { uploadedAt: 'desc' },
    // });

    // Mock data for now
    return [];
  } catch (error) {
    console.error("Failed to fetch documents:", error);
    throw new Error("Failed to fetch documents");
  }
}

export async function getDocument(_id: string): Promise<Document> {
  try {
    // const document = await db.document.findUnique({
    //   where: { id },
    // });

    // if (!document) {
    //   throw new Error('Document not found');
    // }

    // return document;

    throw new Error("Not implemented");
  } catch (error) {
    console.error("Failed to fetch document:", error);
    throw error;
  }
}

export async function uploadDocument(formData: FormData): Promise<Document> {
  try {
    const file = formData.get("file") as File;
    if (!file) {
      throw new Error("No file provided");
    }

    // Validate file
    const validation = uploadDocumentSchema.parse({
      name: file.name,
      type: file.name.split(".").pop()?.toLowerCase() || "txt",
      sizeInBytes: file.size,
    });

    // Upload to S3
    // const s3Url = await uploadToS3(file);

    // Create document record in database
    // const document = await db.document.create({
    //   data: {
    //     name: validation.name,
    //     type: validation.type,
    //     sizeInBytes: validation.sizeInBytes,
    //     s3Url,
    //     status: 'uploading',
    //     uploadedAt: new Date(),
    //     vectorCount: 0,
    //     chatbotIds: [],
    //   },
    // });

    // Trigger processing job
    // await queueDocumentProcessing(document.id);

    revalidatePath("/dashboard/documents");

    // Mock response
    const mockDocument: Document = {
      id: crypto.randomUUID(),
      name: validation.name,
      type: validation.type as Document["type"],
      status: "uploading",
      sizeInBytes: validation.sizeInBytes,
      uploadedAt: new Date(),
      metadata: {},
      vectorCount: 0,
      s3Url: "",
      chatbotIds: [],
    };

    return mockDocument;
  } catch (error) {
    console.error("Failed to upload document:", error);
    if (error instanceof z.ZodError) {
      throw new Error("Invalid file data");
    }
    throw error;
  }
}

export async function deleteDocument(_id: string): Promise<void> {
  try {
    // Delete from vector database
    // await deleteVectorEmbeddings(id);

    // Delete from S3
    // await deleteFromS3(id);

    // Delete from database
    // await db.document.delete({
    //   where: { id },
    // });

    revalidatePath("/dashboard/documents");
  } catch (error) {
    console.error("Failed to delete document:", error);
    throw new Error("Failed to delete document");
  }
}

export async function processDocument(data: unknown): Promise<Document> {
  try {
    const validation = processDocumentSchema.parse(data);

    // Get document
    // const document = await db.document.findUnique({
    //   where: { id: validation.documentId },
    // });

    // if (!document) {
    //   throw new Error('Document not found');
    // }

    // Update status
    // await db.document.update({
    //   where: { id: validation.documentId },
    //   data: { status: 'processing' },
    // });

    // Process document (chunking, embedding, etc.)
    // This would typically be done in a background job
    // await processDocumentPipeline(document, {
    //   chunkSize: validation.chunkSize,
    //   overlap: validation.overlap,
    // });

    revalidatePath("/dashboard/documents");
    revalidatePath(`/dashboard/documents/${validation.documentId}`);

    throw new Error("Not implemented");
  } catch (error) {
    console.error("Failed to process document:", error);
    throw error;
  }
}

// Helper function to handle document processing pipeline
async function processDocumentPipeline(
  _document: Document,
  _options: { chunkSize: number; overlap: number },
): Promise<void> {
  // 1. Download from S3
  // 2. Extract text based on file type
  // 3. Chunk text
  // 4. Generate embeddings for each chunk
  // 5. Store in Pinecone
  // 6. Update document status and metadata
}
