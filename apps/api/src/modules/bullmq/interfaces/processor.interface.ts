import { Job } from 'bullmq';
import { BaseJobData, JobResult } from './queue.interface';

/**
 * Base processor interface
 */
export interface BaseProcessor<T extends BaseJobData = BaseJobData> {
  process(job: Job<T>): Promise<JobResult>;
}

/**
 * Processor registration metadata
 */
export interface ProcessorMetadata {
  queueName: string;
  processorName: string;
  concurrency?: number;
}

/**
 * Processor factory interface
 */
export interface ProcessorFactory {
  create(metadata: ProcessorMetadata): BaseProcessor;
}

/**
 * Processor registration interface
 */
export interface ProcessorRegistration {
  queueName: string;
  processor: BaseProcessor;
  concurrency?: number;
}
