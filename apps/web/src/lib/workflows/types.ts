import { Edge, Node } from '@xyflow/react';

export type WorkflowStatus = 'DRAFT' | 'ACTIVE' | 'PAUSED';

export interface WorkflowDefinition {
  nodes: Node[];
  edges: Edge[];
}

export interface Workflow {
  id: string;
  name: string;
  description?: string;
  definition: WorkflowDefinition;
  enabled: boolean;
  createdAt: Date;
  updatedAt: Date;
  lastRunAt?: Date;
  status: WorkflowStatus;
}

export type ConnectorType = 'SOURCE' | 'ACTION' | 'TRANSFORM';

export interface ConnectorParam {
  name: string;
  label: string;
  type: 'string' | 'number' | 'boolean' | 'select' | 'secret';
  required?: boolean;
  options?: { label: string; value: string }[]; // For select type
  defaultValue?: any;
}

export interface Connector {
  id: string;
  type: ConnectorType;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  params: ConnectorParam[];
  toolName?: string; // LangChain tool name
  outputSchema?: any; // JSON Schema for the output
}
