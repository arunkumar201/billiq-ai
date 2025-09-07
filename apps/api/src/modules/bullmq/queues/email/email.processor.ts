import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Injectable, Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { EmailTemplateService } from '../../../email/email-template.service';
import { QUEUE_NAMES } from '../../constants/queue-names';
import { BaseProcessor } from '../../interfaces/processor.interface';
import { JobResult } from '../../interfaces/queue.interface';
import { EmailJobData, EmailSendResult, TemplateEmailJobData } from './email.types';

@Injectable()
@Processor(QUEUE_NAMES.EMAIL, { concurrency: 1 })
export class EmailProcessor extends WorkerHost implements BaseProcessor<EmailJobData> {
  private readonly logger = new Logger(EmailProcessor.name);

  constructor(private readonly emailTemplateService: EmailTemplateService) {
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

      // Use template service to process email based on template type
      const result: EmailSendResult = await this.emailTemplateService.processEmailByTemplate(
        data as TemplateEmailJobData,
      );

      const processingTime = Date.now() - startTime;

      this.logger.log(`Email job ${job.id} completed successfully in ${processingTime}ms`);

      return {
        success: true,
        data: result,
        processingTime,
        attempts: job.attemptsMade,
      };
    } catch (error) {
      const processingTime = Date.now() - startTime;

      this.logger.error(`Email job ${job.id} failed after ${processingTime}ms:`, {
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined,
        jobData: data,
        processingTime,
        attempts: job.attemptsMade,
      });

      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        processingTime,
        attempts: job.attemptsMade,
      };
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
   * Validate email address format
   */
  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}
