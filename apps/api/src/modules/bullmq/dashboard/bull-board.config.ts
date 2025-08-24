import { createBullBoard } from '@bull-board/api';
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { ExpressAdapter } from '@bull-board/express';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import type { RequestHandler } from 'express';

/**
 * Bull Board dashboard configuration
 */
@Injectable()
export class BullBoardConfig {
  private static instance: BullBoardConfig;
  private serverAdapter: ExpressAdapter;
  private queues: Map<string, Queue> = new Map();

  private constructor() {
    /* eslint-disable @typescript-eslint/no-unsafe-return */

    this.serverAdapter = new ExpressAdapter();
    // Use global prefix so assets resolve when visiting /api/v1/admin/queues

    this.serverAdapter.setBasePath('/api/v1/admin/queues');
  }

  /**
   * Get singleton instance
   */
  static getInstance(): BullBoardConfig {
    if (!BullBoardConfig.instance) {
      BullBoardConfig.instance = new BullBoardConfig();
    }
    return BullBoardConfig.instance;
  }

  /**
   * Initialize Bull Board with queues
   */
  initializeBullBoard(queues: Map<string, Queue>): void {
    this.queues = queues;

    const queueAdapters = Array.from(queues.values()).map(
      (queue) => new BullMQAdapter(queue),
    );

    createBullBoard({
      queues: queueAdapters,
      serverAdapter: this.serverAdapter,
      options: {
        uiConfig: {
          boardTitle: 'BilliqAI Queue Dashboard',
          miscLinks: [
            {
              text: 'API Documentation',
              url: '/docs',
            },
            {
              text: 'Auth API Documentation',
              url: '/api/v1/auth/docs',
            },
            {
              text: 'Bull Board (this page)',
              url: '/api/v1/admin/queues',
            },
          ],
        },
      },
    });
  }

  /**
   * Add a new queue to the dashboard
   */
  addQueue(queueName: string, queue: Queue): void {
    if (this.queues.has(queueName)) {
      return;
    }

    this.queues.set(queueName, queue);

    // Re-initialize Bull Board with updated queues
    this.initializeBullBoard(this.queues);
  }

  /**
   * Remove a queue from the dashboard
   */
  removeQueue(queueName: string): void {
    if (!this.queues.has(queueName)) {
      return;
    }

    this.queues.delete(queueName);

    // Re-initialize Bull Board with updated queues
    this.initializeBullBoard(this.queues);
  }

  /**
   * Get the server adapter for Express integration
   */
  getServerAdapter(): ExpressAdapter {
    return this.serverAdapter;
  }

  /**
   * Get a typed Express middleware/router for mounting
   */
  getExpressRouter(): RequestHandler {
    return this.serverAdapter.getRouter() as unknown as RequestHandler;
  }

  /**
   * Get dashboard statistics
   */
  async getDashboardStats() {
    const stats = new Map();

    for (const [queueName, queue] of this.queues) {
      const [waiting, active, completed, failed, delayed] = await Promise.all([
        queue.getWaiting(),
        queue.getActive(),
        queue.getCompleted(),
        queue.getFailed(),
        queue.getDelayed(),
      ]);

      stats.set(queueName, {
        waiting: waiting.length,
        active: active.length,
        completed: completed.length,
        failed: failed.length,
        delayed: delayed.length,
        total:
          waiting.length +
          active.length +
          completed.length +
          failed.length +
          delayed.length,
      });
    }

    return Object.fromEntries(stats);
  }
}
