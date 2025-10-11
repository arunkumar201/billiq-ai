"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { useUploadDocument } from "@/lib/query/use-documents-query";
import { useChatbotsStore } from "@/lib/stores/use-chatbots-store";
import { Badge } from "@billiq/ui/components/ui/badge";
import { Button } from "@billiq/ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { Label } from "@billiq/ui/components/ui/label";
import { Progress } from "@billiq/ui/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@billiq/ui/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@billiq/ui/components/ui/tabs";
import { cn } from "@billiq/ui/lib/utils";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  FileIcon,
  FilePlus2,
  FileText,
  Upload,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import type React from "react";
import { useCallback, useState } from "react";
import toast from "react-hot-toast";

interface FileUpload {
  file: File;
  id: string;
  status: "pending" | "uploading" | "processing" | "completed" | "error";
  progress: number;
  error?: string;
}

const ACCEPTED_FILE_TYPES = {
  "application/pdf": [".pdf"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
  "text/plain": [".txt"],
  "text/markdown": [".md"],
  "text/csv": [".csv"],
};

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

export default function NewDocumentPage() {
  const router = useRouter();
  const [files, setFiles] = useState<FileUpload[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedChatbotId, setSelectedChatbotId] = useState<string>("");

  const uploadDocument = useUploadDocument();
  const chatbots = useChatbotsStore((state) => state.chatbots);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFiles(droppedFiles);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      handleFiles(selectedFiles);
    }
  };

  const handleFiles = (newFiles: File[]) => {
    const validFiles = newFiles.filter((file) => {
      // Check file size
      if (file.size > MAX_FILE_SIZE) {
        toast.error(`${file.name} is too large. Max size is 50MB`);
        return false;
      }

      // Check file type
      const isValidType =
        Object.keys(ACCEPTED_FILE_TYPES).includes(file.type) ||
        file.name.endsWith(".md") ||
        file.name.endsWith(".txt");

      if (!isValidType) {
        toast.error(`${file.name} is not a supported file type`);
        return false;
      }

      return true;
    });

    const fileUploads: FileUpload[] = validFiles.map((file) => ({
      file,
      id: crypto.randomUUID(),
      status: "pending" as const,
      progress: 0,
    }));

    setFiles((prev) => [...prev, ...fileUploads]);
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const uploadFile = async (fileUpload: FileUpload) => {
    try {
      // Update status to uploading
      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileUpload.id ? { ...f, status: "uploading" as const, progress: 20 } : f,
        ),
      );

      // Simulate progress
      const progressInterval = setInterval(() => {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === fileUpload.id && f.progress < 90 ? { ...f, progress: f.progress + 10 } : f,
          ),
        );
      }, 200);

      // Upload file
      await uploadDocument.mutateAsync(fileUpload.file);

      clearInterval(progressInterval);

      // Update status to completed
      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileUpload.id ? { ...f, status: "completed" as const, progress: 100 } : f,
        ),
      );

      // Redirect after last file
      const allCompleted = files.every(
        (f) => f.id === fileUpload.id || f.status === "completed" || f.status === "error",
      );

      if (allCompleted) {
        setTimeout(() => {
          router.push("/dashboard/documents");
        }, 1000);
      }
    } catch (error) {
      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileUpload.id
            ? {
                ...f,
                status: "error" as const,
                error: error instanceof Error ? error.message : "Upload failed",
              }
            : f,
        ),
      );
    }
  };

  const startUpload = async () => {
    const pendingFiles = files.filter((f) => f.status === "pending");

    for (const file of pendingFiles) {
      await uploadFile(file);
    }
  };

  const getFileIcon = (file: File) => {
    if (file.type === "application/pdf") return "📄";
    if (file.type.includes("word")) return "📝";
    if (file.type === "text/csv") return "📊";
    return "📄";
  };

  const hasFiles = files.length > 0;
  const canUpload = files.some((f) => f.status === "pending");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Upload Documents"
        description="Upload documents to create a knowledge base for your AI chatbots"
        icon={FilePlus2}
        action={
          canUpload
            ? {
                label: "Start Upload",
                onClick: startUpload,
                icon: Upload,
              }
            : undefined
        }
      >
        <Button variant="outline" onClick={() => router.back()} className="gap-2">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </Button>
      </PageHeader>

      <Tabs defaultValue="upload" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upload">Upload Files</TabsTrigger>
          <TabsTrigger value="settings">Processing Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upload Files</CardTitle>
              <CardDescription>
                Drag and drop files or click to browse. Supports PDF, DOCX, TXT, MD, and CSV files
                up to 50MB.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div
                className={cn(
                  "relative rounded-lg border-2 border-dashed p-8 text-center transition-colors",
                  isDragging
                    ? "border-primary bg-primary/5"
                    : "border-muted-foreground/25 hover:border-muted-foreground/50",
                  "cursor-pointer",
                )}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById("file-upload")?.click()}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    document.getElementById("file-upload")?.click();
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label="Upload files"
              >
                <input
                  id="file-upload"
                  type="file"
                  multiple
                  accept={Object.values(ACCEPTED_FILE_TYPES).flat().join(",")}
                  onChange={handleFileSelect}
                  className="sr-only"
                  aria-label="Upload files"
                />

                <div className="mx-auto flex max-w-md flex-col items-center justify-center">
                  <Upload className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-lg font-medium">
                    {isDragging ? "Drop files here" : "Drop files here or click to upload"}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    PDF, DOCX, TXT, Markdown, CSV up to 50MB
                  </p>
                </div>
              </div>

              {hasFiles && (
                <div className="mt-6 space-y-3">
                  <h3 className="text-sm font-medium">Selected Files</h3>
                  <div className="space-y-2">
                    {files.map((fileUpload) => (
                      <div
                        key={fileUpload.id}
                        className="flex items-center gap-3 rounded-lg border p-3"
                      >
                        <div className="text-2xl">{getFileIcon(fileUpload.file)}</div>

                        <div className="flex-1 space-y-1">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium truncate">{fileUpload.file.name}</p>
                            <Badge
                              variant={
                                fileUpload.status === "completed"
                                  ? "default"
                                  : fileUpload.status === "error"
                                    ? "destructive"
                                    : "secondary"
                              }
                              className="text-xs"
                            >
                              {fileUpload.status}
                            </Badge>
                          </div>

                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>{(fileUpload.file.size / 1024 / 1024).toFixed(2)} MB</span>
                            {fileUpload.status === "uploading" && (
                              <>
                                <span>•</span>
                                <span>{fileUpload.progress}%</span>
                              </>
                            )}
                          </div>

                          {(fileUpload.status === "uploading" ||
                            fileUpload.status === "processing") && (
                            <Progress value={fileUpload.progress} className="h-1 mt-2" />
                          )}

                          {fileUpload.error && (
                            <p className="text-xs text-destructive mt-1">{fileUpload.error}</p>
                          )}
                        </div>

                        <div>
                          {fileUpload.status === "completed" ? (
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                          ) : fileUpload.status === "error" ? (
                            <AlertCircle className="h-5 w-5 text-destructive" />
                          ) : fileUpload.status === "pending" ? (
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeFile(fileUpload.id);
                              }}
                            >
                              <X className="h-4 w-4" />
                              <span className="sr-only">Remove file</span>
                            </Button>
                          ) : null}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Processing Settings</CardTitle>
              <CardDescription>
                Configure how documents are processed and which chatbots can access them
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="chatbot">Associate with Chatbot</Label>
                <Select value={selectedChatbotId} onValueChange={setSelectedChatbotId}>
                  <SelectTrigger id="chatbot">
                    <SelectValue placeholder="Select a chatbot (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No chatbot</SelectItem>
                    {chatbots.map((chatbot) => (
                      <SelectItem key={chatbot.id} value={chatbot.id}>
                        {chatbot.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="chunk-size">Chunk Size</Label>
                <Select defaultValue="1000">
                  <SelectTrigger id="chunk-size">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="500">500 tokens</SelectItem>
                    <SelectItem value="1000">1000 tokens (Recommended)</SelectItem>
                    <SelectItem value="2000">2000 tokens</SelectItem>
                    <SelectItem value="4000">4000 tokens</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  How large each text chunk should be when splitting documents
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="overlap">Chunk Overlap</Label>
                <Select defaultValue="100">
                  <SelectTrigger id="overlap">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">No overlap</SelectItem>
                    <SelectItem value="50">50 tokens</SelectItem>
                    <SelectItem value="100">100 tokens (Recommended)</SelectItem>
                    <SelectItem value="200">200 tokens</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Token overlap between chunks to maintain context
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Processing Pipeline</CardTitle>
              <CardDescription>Documents go through the following processing steps</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium">
                    1
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">Upload to Storage</h4>
                    <p className="text-xs text-muted-foreground">
                      Files are securely uploaded to AWS S3
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium">
                    2
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">Text Extraction</h4>
                    <p className="text-xs text-muted-foreground">
                      Extract text content from various file formats
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium">
                    3
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">Chunking</h4>
                    <p className="text-xs text-muted-foreground">
                      Split text into smaller chunks for processing
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium">
                    4
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">Vector Embeddings</h4>
                    <p className="text-xs text-muted-foreground">
                      Generate embeddings using OpenAI or similar
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium">
                    5
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">Store in Pinecone</h4>
                    <p className="text-xs text-muted-foreground">
                      Store vectors for semantic search
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
