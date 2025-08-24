import { InjectQueue } from '@nestjs/bullmq';
import { Injectable, Logger } from '@nestjs/common';
import { Queue } from 'bullmq';
import { JOB_TYPES, JobPriority } from '../../constants/job-types';
import { getJobConfig } from '../../constants/queue-configs';
import { QUEUE_NAMES } from '../../constants/queue-names';
import { EmailJobData } from './email.types';

@Injectable()
export class EmailQueue {
  private readonly logger = new Logger(EmailQueue.name);
  constructor(@InjectQueue(QUEUE_NAMES.EMAIL) private readonly queue: Queue) {}

  /**
   * Add a transactional email job
   */
  async sendTransactionalEmail(
    data: EmailJobData,
    options?: {
      delay?: number;
      priority?: JobPriority;
      attempts?: number;
    },
  ): Promise<void> {
    const jobConfig = getJobConfig(
      QUEUE_NAMES.EMAIL,
      JOB_TYPES.EMAIL.SEND_TRANSACTIONAL,
    );

    await this.queue.add(
      JOB_TYPES.EMAIL.SEND_TRANSACTIONAL,
      {
        ...data,
        type: JOB_TYPES.EMAIL.SEND_TRANSACTIONAL,
        timestamp: Date.now(),
      },
      {
        ...jobConfig,
        ...options,
      },
    );

    this.logger.debug(
      `Transactional email job added for: ${Array.isArray(data.to) ? data.to.map((r) => r.email).join(', ') : data.to.email}`,
    );
  }

  /**
   * Add a marketing email job
   */
  async sendMarketingEmail(
    data: EmailJobData,
    options?: {
      delay?: number;
      priority?: JobPriority;
      attempts?: number;
    },
  ): Promise<void> {
    const jobConfig = getJobConfig(
      QUEUE_NAMES.EMAIL,
      JOB_TYPES.EMAIL.SEND_MARKETING,
    );

    await this.queue.add(
      JOB_TYPES.EMAIL.SEND_MARKETING,
      {
        ...data,
        type: JOB_TYPES.EMAIL.SEND_MARKETING,
        timestamp: Date.now(),
      },
      {
        ...jobConfig,
        ...options,
      },
    );

    this.logger.debug(
      `Marketing email job added for: ${Array.isArray(data.to) ? data.to.map((r) => r.email).join(', ') : data.to.email}`,
    );
  }

  /**
   * Add a notification email job
   */
  async sendNotificationEmail(
    data: EmailJobData,
    options?: {
      delay?: number;
      priority?: JobPriority;
      attempts?: number;
    },
  ): Promise<void> {
    const jobConfig = getJobConfig(
      QUEUE_NAMES.EMAIL,
      JOB_TYPES.EMAIL.SEND_NOTIFICATION,
    );

    await this.queue.add(
      JOB_TYPES.EMAIL.SEND_NOTIFICATION,
      {
        ...data,
        type: JOB_TYPES.EMAIL.SEND_NOTIFICATION,
        timestamp: Date.now(),
      },
      {
        ...jobConfig,
        ...options,
      },
    );

    this.logger.debug(
      `Notification email job added for: ${Array.isArray(data.to) ? data.to.map((r) => r.email).join(', ') : data.to.email}`,
    );
  }

  /**
   * Add a welcome email job
   */
  async sendWelcomeEmail(
    data: EmailJobData,
    options?: {
      delay?: number;
      priority?: JobPriority;
      attempts?: number;
    },
  ): Promise<void> {
    const jobConfig = getJobConfig(
      QUEUE_NAMES.EMAIL,
      JOB_TYPES.EMAIL.SEND_WELCOME,
    );

    await this.queue.add(
      JOB_TYPES.EMAIL.SEND_WELCOME,
      {
        ...data,
        type: JOB_TYPES.EMAIL.SEND_WELCOME,
        timestamp: Date.now(),
      },
      {
        ...jobConfig,
        ...options,
      },
    );

    this.logger.debug(
      `Welcome email job added for: ${Array.isArray(data.to) ? data.to.map((r) => r.email).join(', ') : data.to.email}`,
    );
  }

  /**
   * Add a password reset email job
   */
  async sendPasswordResetEmail(
    data: EmailJobData,
    options?: {
      delay?: number;
      priority?: JobPriority;
      attempts?: number;
    },
  ): Promise<void> {
    const jobConfig = getJobConfig(
      QUEUE_NAMES.EMAIL,
      JOB_TYPES.EMAIL.SEND_PASSWORD_RESET,
    );

    await this.queue.add(
      JOB_TYPES.EMAIL.SEND_PASSWORD_RESET,
      {
        ...data,
        type: JOB_TYPES.EMAIL.SEND_PASSWORD_RESET,
        timestamp: Date.now(),
      },
      {
        ...jobConfig,
        ...options,
      },
    );

    this.logger.debug(
      `Password reset email job added for: ${Array.isArray(data.to) ? data.to.map((r) => r.email).join(', ') : data.to.email}`,
    );
  }

  /**
   * Add a verification email job
   */
  async sendVerificationEmail(
    data: EmailJobData,
    options?: {
      delay?: number;
      priority?: JobPriority;
      attempts?: number;
    },
  ): Promise<void> {
    const jobConfig = getJobConfig(
      QUEUE_NAMES.EMAIL,
      JOB_TYPES.EMAIL.SEND_VERIFICATION,
    );

    await this.queue.add(
      JOB_TYPES.EMAIL.SEND_VERIFICATION,
      {
        ...data,
        type: JOB_TYPES.EMAIL.SEND_VERIFICATION,
        timestamp: Date.now(),
      },
      {
        ...jobConfig,
        ...options,
      },
    );

    this.logger.debug(
      `Verification email job added for: ${Array.isArray(data.to) ? data.to.map((r) => r.email).join(', ') : data.to.email}`,
    );
  }

  /**
   * Add an invoice email job
   */
  async sendInvoiceEmail(
    data: EmailJobData,
    options?: {
      delay?: number;
      priority?: JobPriority;
      attempts?: number;
    },
  ): Promise<void> {
    const jobConfig = getJobConfig(
      QUEUE_NAMES.EMAIL,
      JOB_TYPES.EMAIL.SEND_INVOICE,
    );

    await this.queue.add(
      JOB_TYPES.EMAIL.SEND_INVOICE,
      {
        ...data,
        type: JOB_TYPES.EMAIL.SEND_INVOICE,
        timestamp: Date.now(),
      },
      {
        ...jobConfig,
        ...options,
      },
    );

    this.logger.debug(
      `Invoice email job added for: ${Array.isArray(data.to) ? data.to.map((r) => r.email).join(', ') : data.to.email}`,
    );
  }

  /**
   * Add a receipt email job
   */
  async sendReceiptEmail(
    data: EmailJobData,
    options?: {
      delay?: number;
      priority?: JobPriority;
      attempts?: number;
    },
  ): Promise<void> {
    const jobConfig = getJobConfig(
      QUEUE_NAMES.EMAIL,
      JOB_TYPES.EMAIL.SEND_RECEIPT,
    );

    await this.queue.add(
      JOB_TYPES.EMAIL.SEND_RECEIPT,
      {
        ...data,
        type: JOB_TYPES.EMAIL.SEND_RECEIPT,
        timestamp: Date.now(),
      },
      {
        ...jobConfig,
        ...options,
      },
    );

    this.logger.debug(
      `Receipt email job added for: ${Array.isArray(data.to) ? data.to.map((r) => r.email).join(', ') : data.to.email}`,
    );
  }

  /**
   * Add a generic email job
   */
  async addEmailJob(
    jobType: string,
    data: EmailJobData,
    options?: {
      delay?: number;
      priority?: JobPriority;
      attempts?: number;
    },
  ): Promise<void> {
    const jobConfig = getJobConfig(QUEUE_NAMES.EMAIL, jobType);

    await this.queue.add(
      jobType,
      {
        ...data,
        type: jobType,
        timestamp: Date.now(),
      },
      {
        ...jobConfig,
        ...options,
      },
    );

    this.logger.debug(
      `Email job (${jobType}) added for: ${Array.isArray(data.to) ? data.to.map((r) => r.email).join(', ') : data.to.email}`,
    );
  }

  /**
   * Get queue statistics
   */
  async getStats() {
    const [waiting, active, completed, failed, delayed] = await Promise.all([
      this.queue.getWaiting(),
      this.queue.getActive(),
      this.queue.getCompleted(),
      this.queue.getFailed(),
      this.queue.getDelayed(),
    ]);

    return {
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
    };
  }

  /**
   * Pause the queue
   */
  async pause(): Promise<void> {
    await this.queue.pause();
    this.logger.log('Email queue paused');
  }

  /**
   * Resume the queue
   */
  async resume(): Promise<void> {
    await this.queue.resume();
    this.logger.log('Email queue resumed');
  }

  /**
   * Clean completed jobs
   */
  async clean(grace: number = 24 * 60 * 60 * 1000): Promise<void> {
    await this.queue.clean(grace, 100, 'completed');
    await this.queue.clean(grace, 50, 'failed');
    this.logger.log(`Email queue cleaned (grace period: ${grace}ms)`);
  }
}
