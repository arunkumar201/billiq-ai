import { JobsOptions, QueueOptions } from 'bullmq';

/**
 * Base job data interface
 */
export interface BaseJobData {
  id?: string;
  timestamp?: number;
  userId?: string;
  metadata?: Record<string, any>;
}

/**
 * Queue configuration interface
 */
export interface QueueConfig {
  name: string;
  displayName: string;
  description: string;
  defaultJobOptions: JobsOptions;
  concurrency: number;
  limiter?: {
    max: number;
    duration: number;
  };
  jobTypeConfigs: Record<string, Partial<JobsOptions>>;
}

/**
 * Queue registration interface
 */
export interface QueueRegistration {
  name: string;
  config: QueueConfig;
  options?: QueueOptions;
}

/**
 * Job result interface
 */
export interface JobResult<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  processingTime?: number;
  attempts?: number;
}
