// API client for connectors
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

import { LucideIcon } from 'lucide-react';
import { ConnectorParam, Connector as WorkflowConnector } from '../workflows/types';

export interface Connector {
  id: string;
  name: string;
  description?: string;
  type: 'SOURCE' | 'ACTION' | 'TRANSFORM';
  icon?: string;
  params: ConnectorParam[];
  outputSchema?: any;
  apiConfig?: any;
  isPublic: boolean;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

// Convert API Connector to Workflow Connector
export function toWorkflowConnector(apiConnector: Connector, iconComponent: LucideIcon): WorkflowConnector {
  return {
    id: apiConnector.id,
    type: apiConnector.type,
    label: apiConnector.name,
    description: apiConnector.description || '',
    icon: iconComponent,
    params: apiConnector.params,
    toolName: apiConnector.id,
    outputSchema: apiConnector.outputSchema,
  };
}

export async function fetchConnectors(): Promise<Connector[]> {
  const response = await fetch(`${API_BASE_URL}/connectors`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch connectors');
  }
  
  return response.json();
}

export async function createConnector(data: Partial<Connector>): Promise<Connector> {
  const response = await fetch(`${API_BASE_URL}/connectors`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  
  if (!response.ok) {
    throw new Error('Failed to create connector');
  }
  
  return response.json();
}

export async function updateConnector(id: string, data: Partial<Connector>): Promise<Connector> {
  const response = await fetch(`${API_BASE_URL}/connectors/${id}`, {
    method: 'PATCH',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  
  if (!response.ok) {
    throw new Error('Failed to update connector');
  }
  
  return response.json();
}

export async function deleteConnector(id: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/connectors/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  
  if (!response.ok) {
    throw new Error('Failed to delete connector');
  }
}
