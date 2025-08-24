import { Injectable, OnModuleInit } from '@nestjs/common';
import { Queue } from 'bullmq';
import { CustomLoggerService } from './logger.service';
import { MetricsService } from './metrics.service';

@Injectable()
export class QueueMetricsService implements OnModuleInit {
  private queues: Map<string, Queue> = new Map();
  private metricsInterval: NodeJS.Timeout;

  constructor(
    private readonly logger: CustomLoggerService,
    private readonly metrics: MetricsService,
  ) {
    this.logger.setContext('QueueMetricsService');
  }

  onModuleInit() {
    // Start collecting queue metrics every 30 seconds
    this.metricsInterval = setInterval(() => {
      this.collectQueueMetrics();
    }, 30000);
  }

  onModuleDestroy() {
    if (this.metricsInterval) {
      clearInterval(this.metricsInterval);
    }
  }

  registerQueue(name: string, queue: Queue): void {
    this.queues.set(name, queue);
    this.logger.log(`Registered queue for metrics: ${name}`);
  }

  private async collectQueueMetrics(): Promise<void> {
    for (const [queueName, queue] of this.queues) {
      try {
        const [waiting, active, completed, failed, delayed] = await Promise.all(
          [
            queue.getWaiting(),
            queue.getActive(),
            queue.getCompleted(),
            queue.getFailed(),
            queue.getDelayed(),
          ],
        );

        // Record queue job counts
        this.metrics.setQueueJobs(
          queueName,
          waiting.length,
          active.length,
          completed.length,
          failed.length,
        );

        // Record delayed jobs separately
        const delayedMetric =
          this.metrics.getCustomMetric('queue_delayed_jobs') ||
          this.metrics.createGauge(
            'queue_delayed_jobs',
            'Number of delayed jobs in queue',
            ['queue'],
          );
        if (delayedMetric && 'set' in delayedMetric) {
          delayedMetric.set({ queue: queueName }, delayed.length);
        }

        // Log queue status
        this.logger.logWithMetadata(
          'debug',
          `Queue metrics collected for ${queueName}`,
          {
            waiting: waiting.length,
            active: active.length,
            completed: completed.length,
            failed: failed.length,
            delayed: delayed.length,
          },
        );

        // Check for queue health issues
        if (waiting.length > 100) {
          this.logger.logWithMetadata(
            'warn',
            `High number of waiting jobs in queue ${queueName}`,
            {
              waiting: waiting.length,
            },
          );
        }

        if (failed.length > 50) {
          this.logger.logWithMetadata(
            'warn',
            `High number of failed jobs in queue ${queueName}`,
            {
              failed: failed.length,
            },
          );
        }
      } catch (error) {
        const errorToLog =
          error instanceof Error ? error : new Error(String(error));
        this.logger.logError(errorToLog, 'QueueMetricsService', {
          queueName,
          operation: 'collectMetrics',
        });
        this.metrics.recordError('queue_metrics_collection_error', 'medium');
      }
    }
  }

  recordJobProcessingTime(
    queueName: string,
    jobType: string,
    duration: number,
  ): void {
    this.metrics.recordQueueProcessingTime(queueName, jobType, duration);
  }

  recordJobCompletion(
    queueName: string,
    jobType: string,
    success: boolean,
  ): void {
    const jobCompletionMetric =
      this.metrics.getCustomMetric('queue_job_completions') ||
      this.metrics.createCounter(
        'queue_job_completions',
        'Queue job completions',
        ['queue', 'job_type', 'status'],
      );

    if (jobCompletionMetric && 'inc' in jobCompletionMetric) {
      jobCompletionMetric.inc({
        queue: queueName,
        job_type: jobType,
        status: success ? 'success' : 'failure',
      });
    }
  }

  recordJobRetry(
    queueName: string,
    jobType: string,
    attemptNumber: number,
  ): void {
    const jobRetryMetric =
      this.metrics.getCustomMetric('queue_job_retries') ||
      this.metrics.createCounter('queue_job_retries', 'Queue job retries', [
        'queue',
        'job_type',
      ]);

    if (jobRetryMetric && 'inc' in jobRetryMetric) {
      jobRetryMetric.inc({
        queue: queueName,
        job_type: jobType,
      });
    }

    this.logger.logWithMetadata('warn', `Job retry in queue ${queueName}`, {
      jobType,
      attemptNumber,
    });
  }
}
