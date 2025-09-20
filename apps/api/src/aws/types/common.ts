export type Environment = 'local' | 'dev' | 'staging' | 'prod';

export interface AwsCredentials {
  accessKeyId?: string;
  secretAccessKey?: string;
  sessionToken?: string;
  region?: string;
}

export interface ResourceNaming {
  getResourceName(service: string, name: string, environment: string): string;
  getResourceArn(service: string, resource: string, region: string, accountId: string): string;
}

export interface AwsError extends Error {
  code?: string;
  statusCode?: number;
  retryable?: boolean;
  time?: Date;
}

export interface PaginationOptions {
  limit?: number;
  nextToken?: string;
}

export interface PaginatedResult<T> {
  items: T[];
  nextToken?: string;
  hasMore: boolean;
}

export interface AwsResponse<T> {
  data?: T;
  error?: AwsError;
  metadata?: {
    requestId?: string;
    retryAttempts?: number;
    httpStatusCode?: number;
  };
}
