import { getQueueToken } from '@nestjs/bullmq';
import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import { Queue } from 'bullmq';
import { getAllQueueNames } from './constants/queue-names';
import { BullBoardConfig } from './dashboard/bull-board.config';
import { EmailQueue } from './queues/email/email.queue';

@Injectable()
export class BullmqService implements OnModuleInit {
  private readonly logger = new Logger(BullmqService.name);
  private queues = new Map<string, Queue>();

  constructor(
    private readonly moduleRef: ModuleRef,
    private readonly emailQueue: EmailQueue,
    private readonly bullBoardConfig: BullBoardConfig,
  ) {}

  onModuleInit(): void {
    try {
      // Resolve queues from DI and initialize Bull Board
      // Env filter allows per-queue worker processes
      const all = getAllQueueNames();
      const filter = process.env.WORKER_QUEUES?.split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const names = filter?.length
        ? all.filter((n) => filter.includes(n))
        : all;

      const map = new Map<string, Queue>();
      for (const name of names) {
        const q = this.moduleRef.get<Queue>(getQueueToken(name), {
          strict: false,
        });
        if (q) map.set(name, q);
      }
      this.queues = map;
      this.bullBoardConfig.initializeBullBoard(this.queues);

      this.logger.log('BullMQ service initialized successfully');
    } catch (error) {
      this.logger.error('Failed to initialize BullMQ service:', error);
      throw error;
    }
  }

  /**
   * Get email queue instance
   */
  getEmailQueue(): EmailQueue {
    return this.emailQueue;
  }

  /**
   * Get Bull Board configuration
   */
  getBullBoardConfig(): BullBoardConfig {
    return this.bullBoardConfig;
  }

  /**
   * Get overall system health
   */
  async getSystemHealth() {
    const dashboardStats = await this.bullBoardConfig.getDashboardStats();

    return {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      queues: {
        total: this.queues.size,
        names: Array.from(this.queues.keys()),
      },
      dashboard: dashboardStats,
    };
  }
}
