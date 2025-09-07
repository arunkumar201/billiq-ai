import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Logger,
  Post,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { EmailQueue } from '../bullmq/queues/email/email.queue';
import {
  SendEmailDto,
  EmailResponseDto,
  VerificationEmailDto,
  PasswordResetEmailDto,
  MagicLinkEmailDto,
  WelcomeEmailDto,
} from '../../common/dto/email.dto';

@ApiTags('Email')
@Controller('email')
// @UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class EmailController {
  private readonly logger = new Logger(EmailController.name);

  constructor(private readonly emailQueue: EmailQueue) {}

  @Post('send')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Send email via queue system' })
  @ApiResponse({
    status: 200,
    description: 'Email queued successfully',
    type: EmailResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  async sendEmail(@Body() sendEmailDto: SendEmailDto): Promise<EmailResponseDto> {
    return this.sendEmailInternal(sendEmailDto);
  }

  private async sendEmailInternal(sendEmailDto: SendEmailDto): Promise<EmailResponseDto> {
    try {
      this.logger.log(`Queueing email to: ${sendEmailDto.to}`);

      // Create standardized job data - let processor handle template logic
      const emailJobData = {
        to: { email: sendEmailDto.to, name: '' },
        subject: sendEmailDto.subject,
        templateId: sendEmailDto.templateType,
        templateVariables: sendEmailDto.templateData || {},
        from: sendEmailDto.from ? { email: sendEmailDto.from, name: '' } : undefined,
        replyTo: sendEmailDto.replyTo ? { email: sendEmailDto.replyTo, name: '' } : undefined,
        timestamp: Date.now(),
      };

      // Always use generic email job - processor will handle template selection
      const job = await this.emailQueue.addEmailJob('SEND_EMAIL', emailJobData);

      this.logger.log(`Email queued successfully for: ${sendEmailDto.to}`);

      return {
        success: true,
        message: 'Email queued successfully',
        jobId: job.id?.toString(),
      };
    } catch (error: any) {
      this.logger.error(`Failed to queue email: ${error.message}`, error.stack);

      if (error instanceof BadRequestException) {
        throw error;
      }

      return {
        success: false,
        message: `Failed to queue email: ${error.message}`,
      };
    }
  }

  @Post('send-verification')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Send verification email',
    description: 'Send an email verification message to the user with a verification token and URL',
  })
  @ApiResponse({
    status: 200,
    description: 'Verification email queued successfully',
    type: EmailResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad Request - Invalid input data' })
  async sendVerificationEmail(@Body() data: VerificationEmailDto): Promise<EmailResponseDto> {
    return this.sendEmailInternal({
      to: data.email,
      subject: 'Verify your email address',
      templateType: 'email-verification',
      templateData: data,
    });
  }

  @Post('send-password-reset')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Send password reset email',
    description: 'Send a password reset email with a secure token and reset URL',
  })
  @ApiResponse({
    status: 200,
    description: 'Password reset email queued successfully',
    type: EmailResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad Request - Invalid input data' })
  async sendPasswordResetEmail(@Body() data: PasswordResetEmailDto): Promise<EmailResponseDto> {
    return this.sendEmailInternal({
      to: data.email,
      subject: 'Reset your password',
      templateType: 'forgot-password',
      templateData: data,
    });
  }

  @Post('send-magic-link')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Send magic link email',
    description: 'Send a magic link for passwordless authentication',
  })
  @ApiResponse({
    status: 200,
    description: 'Magic link email queued successfully',
    type: EmailResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad Request - Invalid input data' })
  async sendMagicLinkEmail(@Body() data: MagicLinkEmailDto): Promise<EmailResponseDto> {
    return this.sendEmailInternal({
      to: data.email,
      subject: 'Sign in to your account',
      templateType: 'magic-link-signin',
      templateData: data,
    });
  }

  @Post('send-welcome')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Send welcome email',
    description: 'Send a welcome email to new users with onboarding information',
  })
  @ApiResponse({
    status: 200,
    description: 'Welcome email queued successfully',
    type: EmailResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad Request - Invalid input data' })
  async sendWelcomeEmail(@Body() data: WelcomeEmailDto): Promise<EmailResponseDto> {
    return this.sendEmailInternal({
      to: data.email,
      subject: 'Welcome to BilliqAI!',
      templateType: 'welcome',
      templateData: data,
    });
  }
}
