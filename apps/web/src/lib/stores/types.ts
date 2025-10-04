// Store types following project patterns
export interface Workflow {
  id: string;
  name: string;
  description?: string;
  status: "active" | "inactive" | "draft";
  createdAt: Date;
  updatedAt: Date;
  executionCount: number;
  lastExecutedAt?: Date;
  steps: WorkflowStep[];
  triggerType: "manual" | "schedule" | "event";
  config: {
    timeout: number;
    retries: number;
    notifyOnError: boolean;
  };
}

export interface WorkflowStep {
  id: string;
  type: "document" | "llm" | "action" | "condition";
  name: string;
  config: Record<string, any>;
  nextSteps: string[];
}

export interface Chatbot {
  id: string;
  name: string;
  description?: string;
  status: "active" | "inactive" | "training";
  model: "gpt-4" | "gpt-3.5-turbo" | "claude-3" | "custom";
  systemPrompt: string;
  temperature: number;
  maxTokens: number;
  createdAt: Date;
  updatedAt: Date;
  conversationCount: number;
  documentIds: string[];
  mcpServerId?: string;
  config: {
    enableStreaming: boolean;
    contextWindow: number;
    memoryType: "buffer" | "summary" | "vector";
  };
}

export interface Document {
  id: string;
  name: string;
  type: "pdf" | "docx" | "txt" | "markdown" | "csv";
  status: "uploading" | "processing" | "ready" | "failed";
  sizeInBytes: number;
  uploadedAt: Date;
  processedAt?: Date;
  metadata: {
    pageCount?: number;
    wordCount?: number;
    language?: string;
  };
  vectorCount: number;
  s3Url: string;
  processingError?: string;
  chatbotIds: string[];
}

export interface VectorEmbedding {
  id: string;
  documentId: string;
  content: string;
  embedding?: number[];
  metadata: {
    pageNumber?: number;
    chunkIndex: number;
    tokens: number;
  };
  createdAt: Date;
}

export interface AnalyticsData {
  requests: {
    total: number;
    successful: number;
    failed: number;
    averageResponseTime: number;
  };
  usage: {
    tokensUsed: number;
    documentsProcessed: number;
    conversationsStarted: number;
    uniqueUsers: number;
  };
  costs: {
    llmCosts: number;
    storageCosts: number;
    computeCosts: number;
    totalCosts: number;
  };
  performance: {
    uptime: number;
    errorRate: number;
    p50ResponseTime: number;
    p95ResponseTime: number;
    p99ResponseTime: number;
  };
}

export interface MCPServer {
  id: string;
  name: string;
  type: "minecraft" | "discord" | "slack" | "custom";
  status: "connected" | "disconnected" | "error";
  endpoint: string;
  apiKey?: string;
  config: Record<string, any>;
  chatbotId?: string;
  lastPingAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Team {
  id: string;
  name: string;
  plan: "free" | "starter" | "pro" | "enterprise";
  members: TeamMember[];
  owner: string;
  createdAt: Date;
  billingCycle: "monthly" | "yearly";
  limits: {
    maxChatbots: number;
    maxDocuments: number;
    maxRequests: number;
    maxStorage: number;
  };
}

export interface TeamMember {
  id: string;
  email: string;
  name: string;
  role: "owner" | "admin" | "member" | "viewer";
  joinedAt: Date;
  lastActiveAt: Date;
}

export interface APIKey {
  id: string;
  name: string;
  key: string;
  prefix: string;
  createdAt: Date;
  lastUsedAt?: Date;
  expiresAt?: Date;
  permissions: string[];
  isActive: boolean;
  usageCount: number;
}
