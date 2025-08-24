import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Injectable, Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { JOB_TYPES } from '../../constants/job-types';
import { QUEUE_NAMES } from '../../constants/queue-names';
import { BaseProcessor } from '../../interfaces/processor.interface';
import { JobResult } from '../../interfaces/queue.interface';
import { EmailJobData, EmailSendResult } from './email.types';

@Injectable()
@Processor(QUEUE_NAMES.EMAIL, { concurrency: 1 })
export class EmailProcessor
  extends WorkerHost
  implements BaseProcessor<EmailJobData>
{
  private readonly logger = new Logger(EmailProcessor.name);

  constructor() {
    super();
  }

  /**
   * Process email jobs
   */
  async process(job: Job<EmailJobData>): Promise<JobResult<EmailSendResult>> {
    const { data } = job;
    const startTime = Date.now();

    try {
      this.logger.log(`Processing email job ${job.id} of type ${job.name}`);

      // Validate email data
      this.validateEmailData(data);

      // Process based on job type
      let result: EmailSendResult;

      switch (job.name) {
        case JOB_TYPES.EMAIL.SEND_TRANSACTIONAL:
          result = await this.processTransactionalEmail(data);
          break;
        case JOB_TYPES.EMAIL.SEND_MARKETING:
          result = await this.processMarketingEmail(data);
          break;
        case JOB_TYPES.EMAIL.SEND_NOTIFICATION:
          result = await this.processNotificationEmail(data);
          break;
        case JOB_TYPES.EMAIL.SEND_WELCOME:
          result = await this.processWelcomeEmail(data);
          break;
        case JOB_TYPES.EMAIL.SEND_PASSWORD_RESET:
          result = await this.processPasswordResetEmail(data);
          break;
        case JOB_TYPES.EMAIL.SEND_VERIFICATION:
          result = await this.processVerificationEmail(data);
          break;
        case JOB_TYPES.EMAIL.SEND_INVOICE:
          result = await this.processInvoiceEmail(data);
          break;
        case JOB_TYPES.EMAIL.SEND_RECEIPT:
          result = await this.processReceiptEmail(data);
          break;
        default:
          throw new Error(`Unknown email job type: ${job.name}`);
      }

      const processingTime = Date.now() - startTime;

      this.logger.log(
        `Email job ${job.id} completed successfully in ${processingTime}ms`,
      );

      return {
        success: true,
        data: result,
        processingTime,
        attempts: job.attemptsMade,
      };
    } catch (error) {
      const processingTime = Date.now() - startTime;

      this.logger.error(
        `Email job ${job.id} failed after ${processingTime}ms:`,
        error,
      );
      this.logger.error({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        processingTime,
        attempts: job.attemptsMade,
        message: error instanceof Error ? error.message : JSON.stringify(error),
      });
      throw error;
    }
  }

  /**
   * Validate email data
   */
  private validateEmailData(data: EmailJobData): void {
    if (!data.to) {
      throw new Error('Email recipient is required');
    }

    if (!data.subject) {
      throw new Error('Email subject is required');
    }

    // Validate email addresses
    const recipients = Array.isArray(data.to) ? data.to : [data.to];
    for (const recipient of recipients) {
      if (!this.isValidEmail(recipient.email)) {
        throw new Error(`Invalid email address: ${recipient.email}`);
      }
    }

    if (data.cc) {
      for (const recipient of data.cc) {
        if (!this.isValidEmail(recipient.email)) {
          throw new Error(`Invalid CC email address: ${recipient.email}`);
        }
      }
    }

    if (data.bcc) {
      for (const recipient of data.bcc) {
        if (!this.isValidEmail(recipient.email)) {
          throw new Error(`Invalid BCC email address: ${recipient.email}`);
        }
      }
    }
  }

  /**
   * Process transactional email
   */
  private async processTransactionalEmail(
    data: EmailJobData,
  ): Promise<EmailSendResult> {
    this.logger.debug('Processing transactional email');

    return this.mockEmailSend(data, 'transactional');
  }

  /**
   * Process marketing email
   */
  private async processMarketingEmail(
    data: EmailJobData,
  ): Promise<EmailSendResult> {
    this.logger.debug('Processing marketing email');

    return this.mockEmailSend(data, 'marketing');
  }

  /**
   * Process notification email
   */
  private async processNotificationEmail(
    data: EmailJobData,
  ): Promise<EmailSendResult> {
    this.logger.debug('Processing notification email');

    return this.mockEmailSend(data, 'notification');
  }

  /**
   * Process welcome email
   */
  private async processWelcomeEmail(
    data: EmailJobData,
  ): Promise<EmailSendResult> {
    this.logger.debug('Processing welcome email');

    return this.mockEmailSend(data, 'welcome');
  }

  /**
   * Process password reset email
   */
  private async processPasswordResetEmail(
    data: EmailJobData,
  ): Promise<EmailSendResult> {
    this.logger.debug('Processing password reset email');

    return this.mockEmailSend(data, 'password-reset');
  }

  /**
   * Process verification email
   */
  private async processVerificationEmail(
    data: EmailJobData,
  ): Promise<EmailSendResult> {
    this.logger.debug('Processing verification email');

    return this.mockEmailSend(data, 'verification');
  }

  /**
   * Process invoice email
   */
  private async processInvoiceEmail(
    data: EmailJobData,
  ): Promise<EmailSendResult> {
    this.logger.debug('Processing invoice email');

    return this.mockEmailSend(data, 'invoice');
  }

  /**
   * Process receipt email
   */
  private async processReceiptEmail(
    data: EmailJobData,
  ): Promise<EmailSendResult> {
    this.logger.debug('Processing receipt email');

    return this.mockEmailSend(data, 'receipt');
  }

  /**
   * Validate email address format
   */
  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Mock email sending for development/testing
   */
  private async mockEmailSend(
    data: EmailJobData,
    type: string,
  ): Promise<EmailSendResult> {
    // Simulate network delay
    await new Promise((resolve) =>
      setTimeout(resolve, Math.random() * 1000 + 500),
    );

    const recipients = Array.isArray(data.to) ? data.to : [data.to];
    const emailAddresses = recipients.map((r) => r.email);

    this.logger.log(
      `Mock sending ${type} email to: ${emailAddresses.join(', ')}`,
    );
    this.logger.log(`Subject: ${data.subject}`);

    // Simulate occasional failures for testing retry logic
    // if (Math.random() < 0.5) {
    // 50% failure rate
    throw new Error(`Mock email sending failed for ${type} email`);
    // }

    // return {
    //   messageId: `mock-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    //   accepted: emailAddresses,
    //   rejected: [],
    //   response: `250 OK: Mock ${type} email sent successfully`,
    //   envelope: {
    //     from: data.from?.email || 'noreply@billiq.ai',
    //     to: emailAddresses,
    //   },
    // };
  }
}
