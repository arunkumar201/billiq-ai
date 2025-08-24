import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { EmailQueue } from './queues/email/email.queue';

@Controller('bullmq')
export class BullmqController {
  constructor(private readonly emailQueue: EmailQueue) {}

  /**
   * Enqueue a test transactional email job to verify the email queue flow.
   * POST /api/v1/bullmq/test-email
   */
  @Post('test-email')
  @HttpCode(HttpStatus.ACCEPTED)
  async enqueueTestEmail(
    @Body()
    body: {
      to?: string;
      subject?: string;
    },
  ) {
    const toEmail = body?.to ?? 'test@example.com';
    const subject = body?.subject ?? 'BilliqAI - Test Email';

    await this.emailQueue.sendTransactionalEmail({
      to: { email: toEmail, name: 'Test User' },
      subject,
      html: '<h1>Hello from BilliqAI</h1><p>This is a test email queued via BullMQ.</p>',
      text: 'Hello from BilliqAI - This is a test email queued via BullMQ.',
      tags: ['test', 'bullmq', 'email'],
      trackOpens: true,
      trackClicks: true,
    });

    return {
      status: 'queued',
      queue: 'email',
      jobType: 'transactional',
      to: toEmail,
      subject,
    };
  }

  /**
   * Quick stats for the email queue.
   * GET /api/v1/bullmq/email/stats
   */
  @Get('email/stats')
  async emailStats() {
    return this.emailQueue.getStats();
  }
}
