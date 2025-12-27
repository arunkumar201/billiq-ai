"use client";

import { DashboardCard } from "@/components/dashboard/dashboard-card";
import { PageHeader } from "@/components/dashboard/page-header";
import type { Document, VectorEmbedding } from "@/lib/stores/types";
import { useDocumentsStore } from "@/lib/stores/use-documents-store";
import { Badge } from "@billiq/ui/components/ui/badge";
import { Button } from "@billiq/ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@billiq/ui/components/ui/card";
import { Input } from "@billiq/ui/components/ui/input";
import { Label } from "@billiq/ui/components/ui/label";
import { Progress } from "@billiq/ui/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@billiq/ui/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@billiq/ui/components/ui/tabs";
import { cn } from "@billiq/ui/lib/utils";
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Database,
  FileText,
  HardDrive,
  Hash,
  Loader2,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

// Mock vector data
const _mockVectors: VectorEmbedding[] = [
  {
    id: "1",
    documentId: "doc1",
    content:
      "BilliqAI is an all-in-one AI generation studio that provides powerful tools for content creation.",
    metadata: {
      pageNumber: 1,
      chunkIndex: 0,
      tokens: 15,
    },
    createdAt: new Date(),
  },
  {
    id: "2",
    documentId: "doc1",
    content:
      "The platform supports document processing, chatbot creation, and custom AI integrations.",
    metadata: {
      pageNumber: 1,
      chunkIndex: 1,
      tokens: 12,
    },
    createdAt: new Date(),
  },
];

export default function VectorStorePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);

  // Define SearchResult interface
  interface SearchResult {
    id: string;
    content: string;
    score: number;
    documentName: string;
  }
  const [selectedVector, _setSelectedVector] = useState<VectorEmbedding | null>(null);

  const documents = useDocumentsStore((state) => state.documents);
  const totalVectors = 1234; // Mock value
  const totalDimensions = 1536; // OpenAI embedding dimension
  const indexSize = "124.5 MB"; // Mock value

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      toast.error("Please enter a search query");
      return;
    }

    setIsSearching(true);
    try {
      // Simulate semantic search
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setSearchResults([
        {
          id: "1",
          content: "BilliqAI provides powerful AI tools...",
          score: 0.95,
          documentName: "Product Overview.pdf",
        },
        {
          id: "2",
          content: "AI generation capabilities include...",
          score: 0.87,
          documentName: "Features Guide.pdf",
        },
      ]);

      toast.success(`Found ${2} relevant results`);
    } catch (_error) {
      toast.error("Search failed");
    } finally {
      setIsSearching(false);
    }
  };

  const _handleDeleteVector = async (_vectorId: string) => {
    try {
      // Implement vector deletion
      toast.success("Vector deleted successfully");
    } catch (_error) {
      toast.error("Failed to delete vector");
    }
  };

  const handleReindexDocument = async (_documentId: string) => {
    try {
      toast.loading("Reindexing document...", { id: "reindex" });
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("Document reindexed successfully", { id: "reindex" });
    } catch (_error) {
      toast.error("Failed to reindex document", { id: "reindex" });
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Vector Store"
        description="Manage vector embeddings and search through your knowledge base"
        icon={Database}
        action={{
          label: "Refresh Index",
          onClick: () => toast.success("Index refreshed"),
          icon: RefreshCw,
        }}
      >
        <Button variant="outline" onClick={() => router.back()} className="gap-2">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </Button>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Total Vectors"
          icon="hash"
          value={totalVectors.toLocaleString()}
          change={{ value: 12, label: "from last week", trend: "up" }}
        />
        <DashboardCard
          title="Index Size"
          icon="hard-drive"
          value={indexSize}
          change={{ value: 8, label: "from last week", trend: "up" }}
        />
        <DashboardCard
          title="Dimensions"
          icon="activity"
          value={totalDimensions.toLocaleString()}
          change={{ value: 0, label: "OpenAI standard", trend: "neutral" }}
        />
        <DashboardCard
          title="Avg Query Time"
          icon="clock"
          value="45ms"
          change={{ value: -5, label: "improvement", trend: "up" }}
        />
      </div>

      <Tabs defaultValue="search" className="space-y-4">
        <TabsList>
          <TabsTrigger value="search">Semantic Search</TabsTrigger>
          <TabsTrigger value="vectors">Vector Management</TabsTrigger>
          <TabsTrigger value="configuration">Configuration</TabsTrigger>
        </TabsList>

        <TabsContent value="search" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Search Your Knowledge Base</CardTitle>
              <CardDescription>
                Perform semantic search across all indexed documents using natural language
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Ask a question or search for information..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="flex-1"
                />
                <Button onClick={handleSearch} disabled={isSearching}>
                  {isSearching ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Search className="h-4 w-4" />
                  )}
                  <span className="ml-2">Search</span>
                </Button>
              </div>

              {searchResults.length > 0 && (
                <div className="space-y-3 mt-6">
                  <h3 className="text-sm font-medium">Search Results</h3>
                  {searchResults.map((result) => (
                    <Card key={result.id} className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1 flex-1">
                          <p className="text-sm">{result.content}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <FileText className="h-3 w-3" />
                            <span>{result.documentName}</span>
                            <span>•</span>
                            <span>Score: {result.score.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Search Analytics</CardTitle>
              <CardDescription>Popular searches and query performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium mb-2">Popular Queries</h4>
                  <div className="flex flex-wrap gap-2">
                    {["AI capabilities", "document processing", "chatbot features", "pricing"].map(
                      (query) => (
                        <Badge
                          key={query}
                          variant="secondary"
                          className="cursor-pointer hover:bg-secondary/80"
                          onClick={() => setSearchQuery(query)}
                        >
                          {query}
                        </Badge>
                      ),
                    )}
                  </div>
                </div>
                <div className="grid gap-4 pt-4 border-t md:grid-cols-3">
                  <div>
                    <p className="text-sm font-medium">Total Searches</p>
                    <p className="text-2xl font-bold">1,234</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Avg Response Time</p>
                    <p className="text-2xl font-bold">45ms</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Success Rate</p>
                    <p className="text-2xl font-bold">98.5%</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vectors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Document Vectors</CardTitle>
              <CardDescription>
                Manage vector embeddings for each document in your knowledge base
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Document</TableHead>
                    <TableHead>Vectors</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Updated</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {documents.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center text-muted-foreground">
                        No documents indexed yet
                      </TableCell>
                    </TableRow>
                  ) : (
                    documents.map((doc) => (
                      <TableRow key={doc.id}>
                        <TableCell className="font-medium">{doc.name}</TableCell>
                        <TableCell>{doc.vectorCount || 0}</TableCell>
                        <TableCell>{((doc.vectorCount || 0) * 6.1).toFixed(1)} KB</TableCell>
                        <TableCell>
                          <Badge variant={doc.status === "ready" ? "default" : "secondary"}>
                            {doc.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {doc.processedAt ? new Date(doc.processedAt).toLocaleDateString() : "—"}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleReindexDocument(doc.id)}
                          >
                            <RefreshCw className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Vector Details</CardTitle>
              <CardDescription>Detailed view of vector embeddings and chunks</CardDescription>
            </CardHeader>
            <CardContent>
              {selectedVector ? (
                <div className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label>Vector ID</Label>
                      <p className="text-sm text-muted-foreground">{selectedVector.id}</p>
                    </div>
                    <div>
                      <Label>Document ID</Label>
                      <p className="text-sm text-muted-foreground">{selectedVector.documentId}</p>
                    </div>
                    <div>
                      <Label>Tokens</Label>
                      <p className="text-sm text-muted-foreground">
                        {selectedVector.metadata.tokens}
                      </p>
                    </div>
                    <div>
                      <Label>Chunk Index</Label>
                      <p className="text-sm text-muted-foreground">
                        {selectedVector.metadata.chunkIndex}
                      </p>
                    </div>
                  </div>
                  <div>
                    <Label>Content</Label>
                    <p className="text-sm text-muted-foreground mt-1">{selectedVector.content}</p>
                  </div>
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  Select a vector from the table above to view details
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="configuration" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pinecone Configuration</CardTitle>
              <CardDescription>Configure your Pinecone vector database settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 p-3 rounded-lg bg-green-50 dark:bg-green-950/20">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <p className="text-sm">Connected to Pinecone</p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="index-name">Index Name</Label>
                  <Input id="index-name" value="billiq-ai-prod" readOnly className="bg-muted" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="environment">Environment</Label>
                  <Input id="environment" value="us-west1-gcp" readOnly className="bg-muted" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dimensions">Dimensions</Label>
                  <Input id="dimensions" value="1536" readOnly className="bg-muted" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="metric">Distance Metric</Label>
                  <Input id="metric" value="cosine" readOnly className="bg-muted" />
                </div>
              </div>

              <div className="pt-4 border-t">
                <h4 className="text-sm font-medium mb-3">Index Statistics</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Total Vectors</span>
                    <span className="font-medium">{totalVectors.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Index Fullness</span>
                    <div className="flex items-center gap-2">
                      <Progress value={12} className="w-24" />
                      <span className="text-sm font-medium">12%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Namespace</span>
                    <span className="font-medium">default</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Embedding Configuration</CardTitle>
              <CardDescription>Configure how text is converted to vectors</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="embedding-model">Embedding Model</Label>
                <Input
                  id="embedding-model"
                  value="text-embedding-ada-002"
                  readOnly
                  className="bg-muted"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="chunk-size">Default Chunk Size</Label>
                <Input id="chunk-size" value="1000 tokens" readOnly className="bg-muted" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="overlap">Default Overlap</Label>
                <Input id="overlap" value="100 tokens" readOnly className="bg-muted" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
