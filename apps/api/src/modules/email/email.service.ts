/* eslint-disable @typescript-eslint/no-explicit-any */
import { SES } from '@billiq-ai/aws-clients';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AwsService } from '../aws/aws.service';
import { TemplateRenderer } from './template-renderer';

export interface EmailRecipient {
  email: string;
  name?: string;
}

export interface EmailSendResult {
  messageId: string;
  accepted: string[];
  rejected: string[];
}

export const EMAIL_TEMPLATE_IDS = {
  EMAIL_VERIFICATION: 'email-verification',
  FORGOT_PASSWORD: 'forgot-password',
  MAGIC_LINK_SIGNIN: 'magic-link-signin',
  WELCOME: 'welcome',
} as const;

export type EmailTemplateId = (typeof EMAIL_TEMPLATE_IDS)[keyof typeof EMAIL_TEMPLATE_IDS];

export interface EmailSendOptions {
  to: string | string[];
  subject: string;
  templateId: EmailTemplateId;
  templateData: Record<string, any>;
  from?: string;
  replyTo?: string;
}

export interface EmailSendResult {
  messageId: string;
  accepted: string[];
  rejected: string[];
}

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private readonly templateRenderer: TemplateRenderer;
  private readonly defaultFromEmail: string;
  private readonly webUrl: string;
  private readonly supportEmail: string;

  constructor(
    private readonly awsService: AwsService,
    private readonly configService: ConfigService,
  ) {
    this.templateRenderer = new TemplateRenderer();
    this.defaultFromEmail = this.configService.get('DEFAULT_FROM_EMAIL') || 'noreply@billiq.ai';

    this.webUrl = this.configService.get('WEB_URL') || 'https://billiq.ai';
    this.supportEmail = this.configService.get('SUPPORT_EMAIL') || 'support@billiq.ai';
  }

  async sendEmail(options: EmailSendOptions): Promise<EmailSendResult> {
    const { html, text } = await this.templateRenderer.renderTemplate(
      options.templateId,
      options.templateData,
    );

    const recipients = Array.isArray(options.to) ? options.to : [options.to];
    const fromEmail = options.from || this.defaultFromEmail;

    const command = new SES.SendEmailCommand({
      Source: fromEmail,
      Destination: {
        ToAddresses: recipients,
      },
      Message: {
        Subject: {
          Data: options.subject,
          Charset: 'UTF-8',
        },
        Body: {
          Html: {
            Data: html,
            Charset: 'UTF-8',
          },
          Text: {
            Data: text,
            Charset: 'UTF-8',
          },
        },
      },
      ReplyToAddresses: options.replyTo ? [options.replyTo] : undefined,
    });

    try {
       
      const result = (await this.awsService.sesClient.send(command));
      this.logger.log(`Email sent successfully. MessageId: ${result.MessageId}`);

      return {
        messageId: result.MessageId,
        accepted: recipients,
        rejected: [],
      };
    } catch (error: any) {
      this.logger.error(`Failed to send email: ${error.message}`, error.stack);
      throw error;
    }
  }

  async sendVerificationEmail(data: {
    email: string;
    firstName: string;
    url: string;
    token: string;
    webUrl?: string;
    subject?: string;
  }): Promise<EmailSendResult> {
    return this.sendEmail({
      to: data.email,
      subject: data.subject || 'Verify Your Email Address',
      templateId: EMAIL_TEMPLATE_IDS.EMAIL_VERIFICATION,
      templateData: {
        firstName: data.firstName,
        email: data.email,
        url: data.url,
        token: data.token,
        webUrl: data.webUrl || this.webUrl,
        supportEmail: this.supportEmail,
      },
    });
  }

  async sendPasswordResetEmail(data: {
    email: string;
    firstName: string;
    url: string;
    token: string;
    subject?: string;
  }): Promise<EmailSendResult> {
    return this.sendEmail({
      to: data.email,
      subject: data.subject || 'Reset Your Password',
      templateId: EMAIL_TEMPLATE_IDS.FORGOT_PASSWORD,
      templateData: {
        firstName: data.firstName,
        email: data.email,
        url: data.url,
        token: data.token,
        webUrl: this.webUrl,
        supportEmail: this.supportEmail,
      },
    });
  }

  async sendMagicLinkEmail(data: {
    email: string;
    firstName: string;
    url: string;
    token: string;
    subject?: string;
  }): Promise<EmailSendResult> {
    return this.sendEmail({
      to: data.email,
      subject: data.subject || 'Sign In to BilliqAI',
      templateId: EMAIL_TEMPLATE_IDS.MAGIC_LINK_SIGNIN,
      templateData: {
        firstName: data.firstName,
        email: data.email,
        url: data.url,
        token: data.token,
        webUrl: this.webUrl,
        supportEmail: this.supportEmail,
      },
    });
  }

  async sendWelcomeEmail(data: {
    email: string;
    firstName: string;
    dashboardUrl: string;
    subject?: string;
  }): Promise<EmailSendResult> {
    return this.sendEmail({
      to: data.email,
      subject: data.subject || 'Welcome to BilliqAI!',
      templateId: EMAIL_TEMPLATE_IDS.WELCOME,
      templateData: {
        firstName: data.firstName,
        email: data.email,
        dashboardUrl: data.dashboardUrl,
        webUrl: this.webUrl,
        supportEmail: this.supportEmail,
      },
    });
  }
}
