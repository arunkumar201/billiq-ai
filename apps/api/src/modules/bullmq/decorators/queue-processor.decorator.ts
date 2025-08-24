import { SetMetadata } from '@nestjs/common';

export const QUEUE_PROCESSOR_METADATA = 'queue:processor';

/**
 * Queue processor decorator options
 */
export interface QueueProcessorOptions {
  queueName: string;
  concurrency?: number;
}

/**
 * Decorator to mark a class as a queue processor
 * enables automatic registration in the processor registry
 */
export const QueueProcessor = (options: QueueProcessorOptions) => {
  return SetMetadata(QUEUE_PROCESSOR_METADATA, options);
};
